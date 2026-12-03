// Sprache der Seite (aus <html lang="...">) und Pfad zum Website-Ordner.
// Die schwedische (/sv/) und englische (/en/) Seite setzen <body data-base="../">.
const LANG = ['sv', 'en'].includes(document.documentElement.lang) ? document.documentElement.lang : 'de';
const BASE = document.body.dataset.base || '';

// Texte, die per JavaScript erzeugt werden
const TEXTE = {
  de: {
    unserHaus: 'Unser Ferienhaus',
    osmMitwirkende: 'OpenStreetMap</a>-Mitwirkende',
    heute: 'Heute',
    wochentage: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
    unbekannt: 'Unbekannt',
    wetterFehler: 'Wetterdaten konnten nicht geladen werden.',
    foto: 'Foto',
    fotoAnzeigen: n => `Foto ${n} anzeigen`
  },
  sv: {
    unserHaus: 'Vårt fritidshus',
    osmMitwirkende: 'OpenStreetMap</a>-bidragsgivare',
    heute: 'Idag',
    wochentage: ['Sön', 'Mån', 'Tis', 'Ons', 'Tor', 'Fre', 'Lör'],
    unbekannt: 'Okänt',
    wetterFehler: 'Väderdata kunde inte laddas.',
    foto: 'Foto',
    fotoAnzeigen: n => `Visa foto ${n}`
  },
  en: {
    unserHaus: 'Our holiday home',
    osmMitwirkende: 'OpenStreetMap</a> contributors',
    heute: 'Today',
    wochentage: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    unbekannt: 'Unknown',
    wetterFehler: 'Weather data could not be loaded.',
    foto: 'Photo',
    fotoAnzeigen: n => `Show photo ${n}`
  }
};
const T = TEXTE[LANG];

// Sprachauswahl (Dropdown mit Flaggen)
const langSwitch = document.querySelector('.lang-switch');
const langButton = langSwitch.querySelector('.lang-button');

function setzeSprachmenu(offen) {
  langSwitch.classList.toggle('open', offen);
  langButton.setAttribute('aria-expanded', offen ? 'true' : 'false');
}

langButton.addEventListener('click', e => {
  e.stopPropagation();
  setzeSprachmenu(!langSwitch.classList.contains('open'));
  document.getElementById('navLinks').classList.remove('open');
});

document.addEventListener('click', e => {
  if (!langSwitch.contains(e.target)) setzeSprachmenu(false);
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && langSwitch.classList.contains('open')) {
    setzeSprachmenu(false);
    langButton.focus();
  }
});

// Gewählte Sprache merken, damit die automatische Weiterleitung
// nach Browsersprache sie nicht wieder überschreibt
langSwitch.querySelectorAll('a[data-lang]').forEach(link => {
  link.addEventListener('click', () => {
    try { localStorage.setItem('sprache', link.dataset.lang); } catch (e) {}
  });
});

// Mobile-Navigation ein-/ausklappen
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  setzeSprachmenu(false);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Karte mit Leaflet (OpenStreetMap) initialisieren
const hausKoordinaten = [57.707521, 15.642175];

const map = L.map('map', { scrollWheelZoom: false });

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">' + T.osmMitwirkende,
  maxZoom: 18
}).addTo(map);

L.marker(hausKoordinaten)
  .addTo(map)
  .bindPopup(T.unserHaus)
  .openPopup();

// Ausflugsziele (siehe js/poi-data.js) als eigene Marker in Gold mit Icon
function poiIcon(emoji) {
  return L.divIcon({
    className: 'poi-marker',
    html: `<span>${emoji}</span>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -15]
  });
}

poiData.forEach(poi => {
  L.marker(poi.coords, { icon: poiIcon(poi.icon) })
    .addTo(map)
    .bindPopup(`<strong>${poi.name[LANG]}</strong><br>${poi.info[LANG]}`);
});

// Kartenausschnitt so wählen, dass Haus und alle Ausflugsziele sichtbar sind
const alleKoordinaten = [hausKoordinaten, ...poiData.map(poi => poi.coords)];

function passeKartenausschnittAn() {
  // invalidateSize erzwingt eine Neuberechnung der Kartengröße - ohne das kann
  // Leaflet sich beim ersten Laden eine falsche (z.B. 0px breite) Größe merken,
  // wodurch fitBounds komplett falsch zoomt.
  map.invalidateSize();
  map.fitBounds(alleKoordinaten, { padding: [30, 30] });
}

passeKartenausschnittAn();
window.addEventListener('load', passeKartenausschnittAn);

// Wetter-Widget (Open-Meteo, kein API-Key nötig)
const wetterCodes = {
  0: ['☀️', 'Klarer Himmel', 'Klar himmel', 'Clear sky'],
  1: ['🌤️', 'Überwiegend klar', 'Mestadels klart', 'Mainly clear'],
  2: ['⛅', 'Teilweise bewölkt', 'Växlande molnighet', 'Partly cloudy'],
  3: ['☁️', 'Bewölkt', 'Mulet', 'Overcast'],
  45: ['🌫️', 'Nebel', 'Dimma', 'Fog'],
  48: ['🌫️', 'Nebel mit Reifbildung', 'Dimma med rimfrost', 'Freezing fog'],
  51: ['🌦️', 'Leichter Nieselregen', 'Lätt duggregn', 'Light drizzle'],
  53: ['🌦️', 'Nieselregen', 'Duggregn', 'Drizzle'],
  55: ['🌧️', 'Starker Nieselregen', 'Kraftigt duggregn', 'Heavy drizzle'],
  56: ['🌧️', 'Gefrierender Nieselregen', 'Underkylt duggregn', 'Freezing drizzle'],
  57: ['🌧️', 'Starker gefrierender Nieselregen', 'Kraftigt underkylt duggregn', 'Heavy freezing drizzle'],
  61: ['🌦️', 'Leichter Regen', 'Lätt regn', 'Light rain'],
  63: ['🌧️', 'Regen', 'Regn', 'Rain'],
  65: ['🌧️', 'Starker Regen', 'Kraftigt regn', 'Heavy rain'],
  66: ['🌧️', 'Gefrierender Regen', 'Underkylt regn', 'Freezing rain'],
  67: ['🌧️', 'Starker gefrierender Regen', 'Kraftigt underkylt regn', 'Heavy freezing rain'],
  71: ['🌨️', 'Leichter Schneefall', 'Lätt snöfall', 'Light snowfall'],
  73: ['🌨️', 'Schneefall', 'Snöfall', 'Snowfall'],
  75: ['❄️', 'Starker Schneefall', 'Kraftigt snöfall', 'Heavy snowfall'],
  77: ['❄️', 'Schneekörner', 'Snökorn', 'Snow grains'],
  80: ['🌦️', 'Leichte Regenschauer', 'Lätta regnskurar', 'Light rain showers'],
  81: ['🌧️', 'Regenschauer', 'Regnskurar', 'Rain showers'],
  82: ['🌧️', 'Starke Regenschauer', 'Kraftiga regnskurar', 'Heavy rain showers'],
  85: ['🌨️', 'Leichte Schneeschauer', 'Lätta snöbyar', 'Light snow showers'],
  86: ['❄️', 'Starke Schneeschauer', 'Kraftiga snöbyar', 'Heavy snow showers'],
  95: ['⛈️', 'Gewitter', 'Åska', 'Thunderstorm'],
  96: ['⛈️', 'Gewitter mit Hagel', 'Åska med hagel', 'Thunderstorm with hail'],
  99: ['⛈️', 'Starkes Gewitter mit Hagel', 'Kraftig åska med hagel', 'Heavy thunderstorm with hail']
};

// Wettercodes: [Icon, Deutsch, Schwedisch, Englisch]
function wetterInfo(code) {
  const eintrag = wetterCodes[code];
  if (!eintrag) return ['🌡️', T.unbekannt];
  return [eintrag[0], eintrag[{ de: 1, sv: 2, en: 3 }[LANG]]];
}

const wetterWochentage = T.wochentage;

async function ladeWetter() {
  const wetterContent = document.getElementById('wetterContent');
  if (!wetterContent) return;

  const [lat, lon] = hausKoordinaten;
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&current_weather=true&daily=weather_code,temperature_2m_max,temperature_2m_min` +
    `&timezone=auto&forecast_days=6`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Wetterdaten nicht verfügbar');
    const data = await response.json();

    const [aktuellIcon, aktuellText] = wetterInfo(data.current_weather.weathercode);

    const tageHtml = data.daily.time.map((datum, i) => {
      const [icon] = wetterInfo(data.daily.weather_code[i]);
      const wochentag = wetterWochentage[new Date(datum).getDay()];
      const max = Math.round(data.daily.temperature_2m_max[i]);
      const min = Math.round(data.daily.temperature_2m_min[i]);
      return `
        <div class="wetter-day">
          <div class="wetter-day-name">${i === 0 ? T.heute : wochentag}</div>
          <span class="wetter-icon">${icon}</span>
          <div class="wetter-temps">
            <span class="wetter-max">${max}°</span> <span class="wetter-min">${min}°</span>
          </div>
        </div>`;
    }).join('');

    wetterContent.innerHTML = `
      <div class="wetter-current">
        <span class="wetter-icon">${aktuellIcon}</span>
        <div>
          <div class="wetter-current-temp">${Math.round(data.current_weather.temperature)}°C</div>
          <div class="wetter-current-desc">${aktuellText}</div>
        </div>
      </div>
      <div class="wetter-forecast">${tageHtml}</div>`;
  } catch (error) {
    wetterContent.innerHTML = `<p class="wetter-status">${T.wetterFehler}</p>`;
  }
}

ladeWetter();

// Slideshows für die Foto-Kategorien
function buildSlideshow(container, captions) {
  const category = galleryData[container.dataset.category];
  if (!category) return;

  // Sortierung erfolgt über den Dateinamen, siehe js/gallery-data.js
  const files = [...category.files].sort();

  const slidesEl = container.querySelector('.slides');
  const dotsEl = container.querySelector('.slide-dots');
  const prevBtn = container.querySelector('.prev');
  const nextBtn = container.querySelector('.next');

  files.forEach((file, i) => {
    const key = `${category.folder}/${file}`;
    const src = BASE + key;

    const slide = document.createElement('div');
    slide.className = 'slide' + (i === 0 ? ' active' : '');

    const img = document.createElement('img');
    img.src = src;
    img.dataset.key = key;
    img.alt = `${category.title[LANG]} – ${T.foto} ${i + 1}`;
    slide.appendChild(img);

    const caption = captions[key];
    if (caption) {
      const captionEl = document.createElement('div');
      captionEl.className = 'slide-caption';
      captionEl.textContent = caption;
      slide.appendChild(captionEl);
    }

    slidesEl.appendChild(slide);

    const dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', T.fotoAnzeigen(i + 1));
    dot.addEventListener('click', () => goTo(i));
    dotsEl.appendChild(dot);
  });

  if (files.length <= 1) {
    prevBtn.style.display = 'none';
    nextBtn.style.display = 'none';
    return;
  }

  const slides = slidesEl.querySelectorAll('.slide');
  const dots = dotsEl.querySelectorAll('.dot');
  let current = 0;

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  nextBtn.addEventListener('click', next);
  prevBtn.addEventListener('click', prev);

  // Wischen auf Touch-Geräten
  let touchStartX = 0;
  slidesEl.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].clientX;
  });
  slidesEl.addEventListener('touchend', e => {
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 40) {
      delta > 0 ? prev() : next();
    }
  });
}

document.querySelectorAll('.slideshow').forEach(el => buildSlideshow(el, captionsData[LANG]));

// Lightbox: Foto in Originalformat groß anzeigen, mit Navigation zum
// nächsten/vorherigen Foto der gleichen Kategorie und Bildunterschrift
const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('img');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrevBtn = document.getElementById('lightboxPrev');
const lightboxNextBtn = document.getElementById('lightboxNext');

let lightboxImages = [];
let lightboxIndex = 0;

function showLightboxImage(index) {
  lightboxIndex = (index + lightboxImages.length) % lightboxImages.length;
  const img = lightboxImages[lightboxIndex];
  lightboxImg.src = img.getAttribute('src');
  lightboxImg.alt = img.alt;
  lightboxCaption.textContent = captionsData[LANG][img.dataset.key] || '';
}

document.querySelectorAll('.slideshow').forEach(container => {
  const imgs = [...container.querySelectorAll('.slide img')];
  imgs.forEach((img, i) => {
    img.addEventListener('click', () => {
      lightboxImages = imgs;
      showLightboxImage(i);
      lightbox.classList.add('open');
    });
  });
});

function closeLightbox() {
  lightbox.classList.remove('open');
  lightboxImg.src = '';
}

function lightboxNext() { showLightboxImage(lightboxIndex + 1); }
function lightboxPrev() { showLightboxImage(lightboxIndex - 1); }

lightboxClose.addEventListener('click', closeLightbox);
lightboxNextBtn.addEventListener('click', lightboxNext);
lightboxPrevBtn.addEventListener('click', lightboxPrev);
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') lightboxNext();
  if (e.key === 'ArrowLeft') lightboxPrev();
});

// Wischen auf Touch-Geräten
let lightboxTouchStartX = 0;
lightbox.addEventListener('touchstart', e => {
  lightboxTouchStartX = e.touches[0].clientX;
});
lightbox.addEventListener('touchend', e => {
  const delta = e.changedTouches[0].clientX - lightboxTouchStartX;
  if (Math.abs(delta) > 40) {
    delta > 0 ? lightboxPrev() : lightboxNext();
  }
});

// Hinweisfenster beim Klick auf "Jetzt buchen"
const buchenBtn = document.getElementById('buchenBtn');
const buchenModal = document.getElementById('buchenModal');
const modalClose = document.getElementById('modalClose');
const modalWeiter = document.getElementById('modalWeiter');

buchenBtn.addEventListener('click', e => {
  e.preventDefault();
  buchenModal.classList.add('open');
});

function closeBuchenModal() {
  buchenModal.classList.remove('open');
}

modalClose.addEventListener('click', closeBuchenModal);
buchenModal.addEventListener('click', e => {
  if (e.target === buchenModal) closeBuchenModal();
});
modalWeiter.addEventListener('click', () => {
  closeBuchenModal();
  window.open(buchenBtn.href, '_blank', 'noopener');
});

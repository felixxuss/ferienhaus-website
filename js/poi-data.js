// Ausflugsziele für die Karte. Koordinaten sind Circa-Angaben (Orts-/Gebietsmitte).
// Genauere Position gewünscht? In Google Maps die Stelle suchen, rechte Maustaste
// auf den Punkt -> die angezeigten Koordinaten kopieren -> hier einsetzen.
//
// HINWEIS: Die Koordinaten für "Katthult", "Bullerbü" und "Rönnäs am Sommen" sind
// grobe Schätzungen (kleine, wenig bekannte Orte) - bitte einmal in Google Maps
// gegenchecken und bei Bedarf anpassen.
//
// Name und Info gibt es je Sprache: de = Deutsch, sv = Schwedisch, en = Englisch.
const poiData = [
  {
    name: { de: 'Astrid-Lindgren-Drehort Katthult', sv: 'Katthult – Astrid Lindgren-inspelningsplats', en: 'Astrid Lindgren film location Katthult' },
    coords: [57.57, 15.87],
    icon: '🎬',
    info: { de: 'Original-Drehort der Astrid-Lindgren-Verfilmungen', sv: 'Originalinspelningsplats för Astrid Lindgren-filmerna', en: 'Original film location of the Astrid Lindgren films' }
  },
  {
    name: { de: 'Bullerbü (Sevedstorp)', sv: 'Bullerbyn (Sevedstorp)', en: 'Bullerbyn / Noisy Village (Sevedstorp)' },
    coords: [57.585, 15.86],
    icon: '🏡',
    info: { de: 'ca. 20 Autominuten entfernt', sv: 'ca 20 minuter med bil', en: 'approx. 20 min by car' }
  },
  {
    name: { de: 'Astrid Lindgrens Welt', sv: 'Astrid Lindgrens Värld', en: 'Astrid Lindgren\'s World' },
    coords: [57.6706, 15.8583],
    icon: '🎡',
    info: { de: 'ca. 20 Autominuten entfernt', sv: 'ca 20 minuter med bil', en: 'approx. 20 min by car' }
  },
  {
    name: { de: 'Norra Kvill Nationalpark', sv: 'Norra Kvills nationalpark', en: 'Norra Kvill National Park' },
    coords: [57.6975, 15.5199],
    icon: '🌲',
    info: { de: 'ca. 10 Autominuten entfernt', sv: 'ca 10 minuter med bil', en: 'approx. 10 min by car' }
  },
  {
    name: { de: 'Vimmerby', sv: 'Vimmerby', en: 'Vimmerby' },
    coords: [57.6667, 15.8667],
    icon: '🏘️',
    info: { de: 'ca. 20 Autominuten entfernt', sv: 'ca 20 minuter med bil', en: 'approx. 20 min by car' }
  },
  {
    name: { de: 'Sommen-See (Rönnäs)', sv: 'Sommen (Rönnäs)', en: 'Lake Sommen (Rönnäs)' },
    coords: [58.02, 15.13],
    icon: '💧',
    info: { de: 'ca. 45 Autominuten entfernt', sv: 'ca 45 minuter med bil', en: 'approx. 45 min by car' }
  },
  {
    name: { de: 'Västervik', sv: 'Västervik', en: 'Västervik' },
    coords: [57.7595, 16.6386],
    icon: '⚓',
    info: { de: 'ca. 1 Autostunde entfernt, Schärenstadt an der Ostsee', sv: 'ca 1 timme med bil, skärgårdsstad vid Östersjön', en: 'approx. 1 hour by car, archipelago town on the Baltic Sea' }
  }
];

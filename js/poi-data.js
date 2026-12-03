// Ausflugsziele für die Karte. Koordinaten sind Circa-Angaben (Orts-/Gebietsmitte).
// Genauere Position gewünscht? In Google Maps die Stelle suchen, rechte Maustaste
// auf den Punkt -> die angezeigten Koordinaten kopieren -> hier einsetzen.
//
// HINWEIS: Die Koordinaten für "Katthult", "Bullerbü" und "Rönnäs am Sommen" sind
// grobe Schätzungen (kleine, wenig bekannte Orte) - bitte einmal in Google Maps
// gegenchecken und bei Bedarf anpassen.
//
// Name und Info gibt es je Sprache: de = Deutsch, sv = Schwedisch.
const poiData = [
  {
    name: { de: 'Astrid-Lindgren-Drehort Katthult', sv: 'Katthult – Astrid Lindgren-inspelningsplats' },
    coords: [57.57, 15.87],
    icon: '🎬',
    info: { de: 'Original-Drehort der Astrid-Lindgren-Verfilmungen', sv: 'Originalinspelningsplats för Astrid Lindgren-filmerna' }
  },
  {
    name: { de: 'Bullerbü (Sevedstorp)', sv: 'Bullerbyn (Sevedstorp)' },
    coords: [57.585, 15.86],
    icon: '🏡',
    info: { de: 'ca. 20 Autominuten entfernt', sv: 'ca 20 minuter med bil' }
  },
  {
    name: { de: 'Astrid Lindgrens Welt', sv: 'Astrid Lindgrens Värld' },
    coords: [57.6706, 15.8583],
    icon: '🎡',
    info: { de: 'ca. 20 Autominuten entfernt', sv: 'ca 20 minuter med bil' }
  },
  {
    name: { de: 'Norra Kvill Nationalpark', sv: 'Norra Kvills nationalpark' },
    coords: [57.6975, 15.5199],
    icon: '🌲',
    info: { de: 'ca. 10 Autominuten entfernt', sv: 'ca 10 minuter med bil' }
  },
  {
    name: { de: 'Vimmerby', sv: 'Vimmerby' },
    coords: [57.6667, 15.8667],
    icon: '🏘️',
    info: { de: 'ca. 20 Autominuten entfernt', sv: 'ca 20 minuter med bil' }
  },
  {
    name: { de: 'Sommen-See (Rönnäs)', sv: 'Sommen (Rönnäs)' },
    coords: [58.02, 15.13],
    icon: '💧',
    info: { de: 'ca. 45 Autominuten entfernt', sv: 'ca 45 minuter med bil' }
  },
  {
    name: { de: 'Västervik', sv: 'Västervik' },
    coords: [57.7595, 16.6386],
    icon: '⚓',
    info: { de: 'ca. 1 Autostunde entfernt, Schärenstadt an der Ostsee', sv: 'ca 1 timme med bil, skärgårdsstad vid Östersjön' }
  }
];

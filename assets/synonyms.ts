export interface SynonymMap {
  [id: string]: {
    [lang: string]: {
      main: string // Hauptbegriff
      synonyms: string[] // alternative Begriffe
    }
  }
}

export const synonyms: SynonymMap = {
  airplane: {
    de: { main: "Flugzeug", synonyms: ["Flieger"] },
    en: { main: "Airplane", synonyms: ["Plane", "Aeroplane"] },
  },
  apple: {
    de: { main: "Apfel", synonyms: [] },
    en: { main: "Apple", synonyms: [] },
  },
  ball: {
    de: { main: "Ball", synonyms: ["Fußball", "Fussball"] },
    en: { main: "Ball", synonyms: ["football", "soccer", "soccer ball", "soccerball"] },
  },
  banana: {
    de: { main: "Banane", synonyms: [] },
    en: { main: "Banana", synonyms: [] },
  },
  bed: {
    de: { main: "Bett", synonyms: [] },
    en: { main: "Bed", synonyms: [] },
  },
  bicycle: {
    de: { main: "Fahrrad", synonyms: ["Rad"] },
    en: { main: "Bicycle", synonyms: ["Bike", "Cycle"] },
  },
  boat: {
    de: { main: "Boot", synonyms: ["Schiff", "Segelboot"] },
    en: { main: "Boat", synonyms: ["Ship", "Vessel", "Sailboat"] },
  },
  book: {
    de: { main: "Buch", synonyms: ["Roman"] },
    en: { main: "Book", synonyms: ["Novel"] },
  },
  brain: {
    de: { main: "Gehirn", synonyms: ["Hirn"] },
    en: { main: "Brain", synonyms: [] },
  },
  bus: {
    de: { main: "Bus", synonyms: [] },
    en: { main: "Bus", synonyms: [] },
  },
  butterfly: {
    de: { main: "Schmetterling", synonyms: ["Motte", "Falter"] },
    en: { main: "Butterfly", synonyms: ["Moth"] },
  },
  candle: {
    de: { main: "Kerze", synonyms: [] },
    en: { main: "Candle", synonyms: [] },
  },
  car: {
    de: { main: "Auto", synonyms: ["Automobil", "Fahrzeug", "PKW"] },
    en: { main: "Car", synonyms: ["Automobile", "Vehicle"] },
  },
  cat: {
    de: { main: "Katze", synonyms: ["Kater"] },
    en: { main: "Cat", synonyms: [] },
  },
  chair: {
    de: { main: "Stuhl", synonyms: ["Sessel",] },
    en: { main: "Chair", synonyms: ["Seat"] },
  },
  clock: {
    de: { main: "Uhr", synonyms: [] },
    en: { main: "Clock", synonyms: ["Watch"] },
  },
  cloud: {
    de: { main: "Wolke", synonyms: [] },
    en: { main: "Cloud", synonyms: [] },
  },
  dog: {
    de: { main: "Hund", synonyms: [] },
    en: { main: "Dog", synonyms: [] },
  },
  door: {
    de: { main: "Tür", synonyms: [] },
    en: { main: "Door", synonyms: [] },
  },
  egg: {
    de: { main: "Ei", synonyms: [] },
    en: { main: "Egg", synonyms: [] },
  },
  fire_department: {
    de: { main: "Feuerwehr", synonyms: ["Löschfahrzeug"] },
    en: { main: "Fire Department", synonyms: ["Fire Truck", "Fire Brigade", "Fire Engine"] },
  },
  fish: {
    de: { main: "Fisch", synonyms: [] },
    en: { main: "Fish", synonyms: [] },
  },
  glasses: {
    de: { main: "Brille", synonyms: [] },
    en: { main: "Glasses", synonyms: ["Spectacles"] },
  },
  guitar: {
    de: { main: "Gitarre", synonyms: ["E-Gitarre", "Egitarre", "E Gitarre", "Elektrische Gitarre"] },
    en: { main: "Guitar", synonyms: ["e-guitar", "electric guitar"] },
  },
  heart: {
    de: { main: "Herz", synonyms: [] },
    en: { main: "Heart", synonyms: [] },
  },
  house: {
    de: { main: "Haus", synonyms: ["Gebäude", "Heim", "Wohnhaus"] },
    en: { main: "House", synonyms: ["Home", "Building", "Residence"] },
  },
  ice_cream: {
    de: { main: "Eis", synonyms: ["Speiseeis", "Eiskrem", "Cremeeis", "Kremeis", "Eiercremeeis", "Softeis", "Eiscreme"] },
    en: { main: "Ice Cream", synonyms: ["Ice", "Soft Serve"] },
  },
  key: {
    de: { main: "Schlüssel", synonyms: [] },
    en: { main: "Key", synonyms: [] },
  },
  knife: {
    de: { main: "Messer", synonyms: [] },
    en: { main: "Knife", synonyms: [] },
  },
  moon: {
    de: { main: "Mond", synonyms: [] },
    en: { main: "Moon", synonyms: [] },
  },
  mouse: {
    de: { main: "Maus", synonyms: [] },
    en: { main: "Mouse", synonyms: [] },
  },
  parrot: {
    de: { main: "Papagei", synonyms: ["Vogel"] },
    en: { main: "Parrot", synonyms: ["Bird"] },
  },
  phone: {
    de: { main: "Telefon", synonyms: ["Handy"] },
    en: { main: "Phone", synonyms: ["Telephone", "Mobile"] },
  },
  piano: {
    de: { main: "Klavier", synonyms: ["Piano", "Flügel", "Klaviatur"] },
    en: { main: "Piano", synonyms: ["Keys"] },
  },
  pig: {
    de: { main: "Schwein", synonyms: [] },
    en: { main: "Pig", synonyms: [] },
  },
  scissors: {
    de: { main: "Schere", synonyms: [] },
    en: { main: "Scissors", synonyms: [] },
  },
  shoe: {
    de: { main: "Schuh", synonyms: [] },
    en: { main: "Shoe", synonyms: [] },
  },
  sun: {
    de: { main: "Sonne", synonyms: [] },
    en: { main: "Sun", synonyms: [] },
  },
  toothbrush: {
    de: { main: "Zahnbürste", synonyms: [] },
    en: { main: "Toothbrush", synonyms: [] },
  },
  tractor: {
    de: { main: "Traktor", synonyms: [] },
    en: { main: "Tractor", synonyms: [] },
  },
  traffic_light: {
    de: { main: "Ampel", synonyms: [] },
    en: { main: "Traffic Light", synonyms: [] },
  },
  train: {
    de: { main: "Zug", synonyms: ["Bahn"] },
    en: { main: "Train", synonyms: ["Railway", "Locomotive"] },
  },
  tree: {
    de: { main: "Baum", synonyms: ["Pflanze"] },
    en: { main: "Tree", synonyms: ["Plant"] },
  },
  umbrella: {
    de: { main: "Regenschirm", synonyms: ["Schirm"] },
    en: { main: "Umbrella", synonyms: [] },
  },
  washing_machine: {
    de: { main: "Waschmaschine", synonyms: [] },
    en: { main: "Washing Machine", synonyms: [] },
  },
}

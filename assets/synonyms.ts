export interface SynonymMap {
  [id: string]: {
    [lang: string]: {
      main: string // Hauptbegriff
      synonyms: string[] // alternative Begriffe
    }
  }
}

export const synonyms: SynonymMap = {
  house: {
    de: { main: "Haus", synonyms: ["Gebäude", "Heim", "Wohnhaus"] },
    en: { main: "House", synonyms: ["Home", "Building", "Residence"] },
  },
  car: {
    de: { main: "Auto", synonyms: ["Automobil", "Fahrzeug", "PKW"] },
    en: { main: "Car", synonyms: ["Automobile", "Vehicle"] },
  },
  dog: {
    de: { main: "Hund", synonyms: ["Welpe", "Vierbeiner"] },
    en: { main: "Dog", synonyms: ["Puppy", "Canine"] },
  },
  cat: {
    de: { main: "Katze", synonyms: ["Stubentiger"] },
    en: { main: "Cat", synonyms: ["Kitten", "Feline"] },
  },
  mouse: {
    de: { main: "Maus", synonyms: ["Nager"] },
    en: { main: "Mouse", synonyms: ["Rodent"] },
  },
  bicycle: {
    de: { main: "Fahrrad", synonyms: ["Rad", "Drahtesel"] },
    en: { main: "Bicycle", synonyms: ["Bike", "Cycle"] },
  },
  airplane: {
    de: { main: "Flugzeug", synonyms: ["Flieger"] },
    en: { main: "Airplane", synonyms: ["Plane"] },
  },
  train: {
    de: { main: "Zug", synonyms: ["Bahn"] },
    en: { main: "Train", synonyms: ["Railway", "Locomotive"] },
  },
  tree: {
    de: { main: "Baum", synonyms: ["Pflanze"] },
    en: { main: "Tree", synonyms: ["Plant"] },
  },
  apple: {
    de: { main: "Apfel", synonyms: [] },
    en: { main: "Apple", synonyms: [] },
  },
  book: {
    de: { main: "Buch", synonyms: ["Roman"] },
    en: { main: "Book", synonyms: ["Novel"] },
  },
  chair: {
    de: { main: "Stuhl", synonyms: ["Sitz", "Sitzmöbel"] },
    en: { main: "Chair", synonyms: ["Seat"] },
  },
  table: {
    de: { main: "Tisch", synonyms: [] },
    en: { main: "Table", synonyms: [] },
  },
  key: {
    de: { main: "Schlüssel", synonyms: [] },
    en: { main: "Key", synonyms: [] },
  },
  door: {
    de: { main: "Tür", synonyms: [] },
    en: { main: "Door", synonyms: [] },
  },
  fish: {
    de: { main: "Fisch", synonyms: [] },
    en: { main: "Fish", synonyms: [] },
  },
  boat: {
    de: { main: "Boot", synonyms: ["Schiff"] },
    en: { main: "Boat", synonyms: ["Ship", "Vessel"] },
  },
  moon: {
    de: { main: "Mond", synonyms: [] },
    en: { main: "Moon", synonyms: [] },
  },
  heart: {
    de: { main: "Herz", synonyms: [] },
    en: { main: "Heart", synonyms: [] },
  },
  phone: {
    de: { main: "Telefon", synonyms: ["Handy"] },
    en: { main: "Phone", synonyms: ["Telephone", "Mobile"] },
  },
  cup: {
    de: { main: "Tasse", synonyms: [] },
    en: { main: "Cup", synonyms: [] },
  },
  clock: {
    de: { main: "Uhr", synonyms: [] },
    en: { main: "Clock", synonyms: ["Watch"] },
  },
  shoe: {
    de: { main: "Schuh", synonyms: [] },
    en: { main: "Shoe", synonyms: [] },
  },
  glasses: {
    de: { main: "Brille", synonyms: [] },
    en: { main: "Glasses", synonyms: ["Spectacles"] },
  },
  ball: {
    de: { main: "Ball", synonyms: [] },
    en: { main: "Ball", synonyms: [] },
  },
  bread: {
    de: { main: "Brot", synonyms: [] },
    en: { main: "Bread", synonyms: [] },
  },
  bus: {
    de: { main: "Bus", synonyms: [] },
    en: { main: "Bus", synonyms: [] },
  },
  ice_cream: {
    de: { main: "Eis", synonyms: ["Speiseeis"] },
    en: { main: "Ice Cream", synonyms: ["Ice"] },
  },
  banana: {
    de: { main: "Banane", synonyms: [] },
    en: { main: "Banana", synonyms: [] },
  },
  egg: {
    de: { main: "Ei", synonyms: [] },
    en: { main: "Egg", synonyms: [] },
  },
  candle: {
    de: { main: "Kerze", synonyms: [] },
    en: { main: "Candle", synonyms: [] },
  },
  bed: {
    de: { main: "Bett", synonyms: [] },
    en: { main: "Bed", synonyms: [] },
  },
  fork: {
    de: { main: "Gabel", synonyms: [] },
    en: { main: "Fork", synonyms: [] },
  },
  umbrella: {
    de: { main: "Regenschirm", synonyms: ["Schirm"] },
    en: { main: "Umbrella", synonyms: [] },
  },
  toothbrush: {
    de: { main: "Zahnbürste", synonyms: [] },
    en: { main: "Toothbrush", synonyms: [] },
  },
  washing_machine: {
    de: { main: "Waschmaschine", synonyms: [] },
    en: { main: "Washing Machine", synonyms: [] },
  },
  tractor: {
    de: { main: "Traktor", synonyms: [] },
    en: { main: "Tractor", synonyms: [] },
  },
  fire_department: {
    de: { main: "Feuerwehr", synonyms: ["Löschfahrzeug"] },
    en: { main: "Fire Department", synonyms: ["Fire Truck", "Fire Brigade"] },
  },
  traffic_light: {
    de: { main: "Ampel", synonyms: [] },
    en: { main: "Traffic Light", synonyms: [] },
  },
  scissors: {
    de: { main: "Schere", synonyms: [] },
    en: { main: "Scissors", synonyms: [] },
  },
  knife: {
    de: { main: "Messer", synonyms: [] },
    en: { main: "Knife", synonyms: [] },
  },
  cloud: {
    de: { main: "Wolke", synonyms: [] },
    en: { main: "Cloud", synonyms: [] },
  },
  butterfly: {
    de: { main: "Schmetterling", synonyms: [] },
    en: { main: "Butterfly", synonyms: [] },
  },
  pig: {
    de: { main: "Schwein", synonyms: [] },
    en: { main: "Pig", synonyms: [] },
  },
  brain: {
    de: { main: "Gehirn", synonyms: [] },
    en: { main: "Brain", synonyms: [] },
  },
  pirate: {
    de: { main: "Pirat", synonyms: [] },
    en: { main: "Pirate", synonyms: [] },
  },
  parrot: {
    de: { main: "Papagei", synonyms: [] },
    en: { main: "Parrot", synonyms: [] },
  },
  piano: {
    de: { main: "Klavier", synonyms: [] },
    en: { main: "Piano", synonyms: [] },
  },
  guitar: {
    de: { main: "Gitarre", synonyms: [] },
    en: { main: "Guitar", synonyms: [] },
  },
  sun: {
    de: { main: "Sonne", synonyms: [] },
    en: { main: "Sun", synonyms: [] },
  },
}
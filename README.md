# Diverse Brain Frontend

## What is this thing?

Welcome to the digital embodiment of "how well can you actually remember stuff when we mess with your learning style." This is a bilingual (German/English, feel free to add Klingon if you're into that) quiz application that's part of [The Diverse Brain](https://www.diversebrain.de/) exhibition.


## The Challenge

Users get thrown into 4 different recall modes:
- **Visual**: Look at pretty pictures
- **Auditory**: Listen to robot voices and pretend it's helpful  
- **Verbal**: Stare at letters
- **Mixed**: All of the above simultaneously

## Technical Setup

### Hardware Requirements
- 2 monitors (because one screen is for peasants)
  - Monitor 1: Touch screen for user interaction
  - Monitor 2: Vertical display for live statistics (yes, vertical, we're fancy like that)
- A Raspberry Pi (see [Raspi Setup README](./RASPBERRY_PI_SETUP.md) for the gory details)

### The Code Situation

CSS is hacky, there's been zero linting, and there won't be any future updates. It works for the current use case, and the original author cannot be bothered to clean up this mess. 

*If this offends your sensibilities, feel free to fork it and make it beautiful. We'll all pretend to be impressed.*

## Features That Actually Work

### Live Statistics Dashboard
- Most popular learning style
- Average scores
- Average recall times
- Total quiz attempts

### The Science Behind it
This isn't just random educational torture. It's *researched* educational torture, inspired by actual studies:
- [Learning Styles and Memory](https://journals.sagepub.com/doi/10.1177/0098628315589505)
- [More Learning Style Research](https://www.sciencedirect.com/science/article/pii/S1041608006000331?via%3Dihub)

## Additional Resources

### Text-to-Speech
I used [TTSMaker](https://ttsmaker.com/) to create the audio files for the terms with the follwing - well named - voices:
- 148 - 🔥alayna-🇺🇸united states female (hot + unlimited)
- 289 - 🔥 audwin-🇩🇪standard-männerstimme (beliebt + unbegrenzte verwendung)

### Images
Icons courtesy of [OpenMoji](https://openmoji.org/library/).

## Installation

1. Clone this repository
2. Pray to the JavaScript gods
3. Cross your fingers and ```npm install && npm run dev```

4. (Bonus) Set up your Dual Screen - Raspberry Pi (seriously, check that [setup guide](./RASPBERRY_PI_SETUP.md))

## Contributing

Found a bug? Want to add a feature? Cool. The author has moved on to other projects and is probably not coming back to fix your edge cases.

---

*Part of The Diverse Brain 2025 exhibition - where neuroscience meets questionable web development practices.*
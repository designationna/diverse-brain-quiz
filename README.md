# Diverse Brain Frontend

## What is this?
This is a bilingual (German/English) quiz application that's part of [The Diverse Brain](https://www.diversebrain.de/) exhibition.


## The Challenge

Users get thrown into 4 different recall modes:
- **Visual**: pretty pictures
- **Auditory**: Listen to robot voices
- **Verbal**: Stare at words
- **Mixed**: All of the above simultaneously

## Technical Setup

### Hardware Requirements
- 2 monitors
  - Monitor 1: Touch screen for user interaction
  - Monitor 2: Vertical display for live statistics (yes, vertical, we're fancy like that)
- A Raspberry Pi (see [Raspi Setup README](./RASPBERRY_PI_SETUP.md) for more details)

### The Code Situation

CSS is hacky, there's been zero linting, and there likely won't be any future updates. It works tho.

## Features

### Live Statistics Dashboard
- Most popular learning style
- Average scores
- Average recall times
- Total quiz attempts

### The Science Behind it
This isn't just a random quiz. It's a *researched* random quiz, inspired by actual studies:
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
3. ```bun install && bun run dev``` (or another package manager of your choice)
4. (Bonus) Set up your Dual Screen - Raspberry Pi (check that [setup guide](./RASPBERRY_PI_SETUP.md))

## Contributing

Found a bug? Want to add a feature? Cool. The author has moved on to other projects and is probably not coming back.

---

*Part of The Diverse Brain 2025 exhibition - where neuroscience meets questionable web development practices.*

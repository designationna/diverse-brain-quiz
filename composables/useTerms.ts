import { synonyms } from '@/assets/synonyms'

export interface TermEntry {
  id: string
  names: {
    [lang: string]: {
      main: string
      synonyms: string[]
    }
  }
  svg: string
  audio: {
    [lang: string]: string
  }
}

export const useTerms = async (): Promise<TermEntry[]> => {
  const svgFiles = import.meta.glob('/assets/svg/*.svg', { as: 'raw' })
  const audioFiles = import.meta.glob('/assets/audio/*/*.mp3', { as: 'url' })

  // Alle SVG-Begriffe
  const allIds = Object.keys(svgFiles).map(file =>
    file.split('/').pop()?.replace('.svg', '') || ''
  )

  // Alle verfügbaren Sprachen aus Pfad extrahieren
  const languageSet = new Set<string>()
  for (const file of Object.keys(audioFiles)) {
    const parts = file.split('/')
    if (parts.length >= 4) {
      languageSet.add(parts[3])
    }
  }
  const languages = Array.from(languageSet)

  const terms: TermEntry[] = []

  for (const id of allIds) {
    const hasSvg = `/assets/svg/${id}.svg` in svgFiles
    if (!hasSvg) continue

    const audio: Record<string, string> = {}
    let allAudioPresent = true

    for (const lang of languages) {
      const audioPath = `/assets/audio/${lang}/${id}.mp3`
      if (audioPath in audioFiles) {
        audio[lang] = await audioFiles[audioPath]()
      } else {
        console.warn(`[useTerms] Fehlende Audiodatei: ${audioPath}`)
        allAudioPresent = false
        break
      }
    }

    if (!allAudioPresent) continue

    const svg = await svgFiles[`/assets/svg/${id}.svg`]()

    const nameData: TermEntry['names'] = {}

    for (const lang of languages) {
      const synonym = synonyms[id]?.[lang]
      if (!synonym) {
        console.warn(`[useTerms] Fehlende Synonyme für ${id} (${lang})`)
        allAudioPresent = false
        break
      }
      nameData[lang] = {
        main: synonym.main,
        synonyms: synonym.synonyms,
      }
    }

    if (!allAudioPresent) continue

    terms.push({
      id,
      names: nameData,
      svg,
      audio,
    })
  }

  return terms
}

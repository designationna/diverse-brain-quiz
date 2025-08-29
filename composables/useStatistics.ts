export function useStatistics(data: Ref<Score[]>) {
  const { $i18n } = useNuxtApp()
  const currentSlide = ref(0);

  // Besucheranzahl = Anzahl aller Einträge
  const visitorCount = computed(() => data.value.length);

  // Beliebtester Learning Style
  const mostPopularLearningStyle = computed(() => {
    const counts: Record<string, number> = {};
    data.value.forEach((d) => {
      if (d.learningStyle !== 'mixed') {
        counts[d.learningStyle] = (counts[d.learningStyle] || 0) + 1;
      }
    });

    let maxStyle = "";
    let maxCount = 0;
    for (const [style, count] of Object.entries(counts)) {
      if (count > maxCount) {
        maxStyle = style;
        maxCount = count;
      }
    }
    return maxStyle || "n/a";
  });

  // Average Score per Learning Style
  const averageScorePerLearningStyle = computed(() => {
    const scores: Record<string, { guessedTerms: number; totalTerms: number }> = {};
    data.value.forEach((d) => {
        const achievedScore = d.guessedTerms.length
        const maxScore = d.selectedTerms.length
      if (!scores[d.learningStyle]) {
        scores[d.learningStyle] = { guessedTerms: 0, totalTerms: 0 };
      }
      scores[d.learningStyle].guessedTerms += achievedScore;
      scores[d.learningStyle].totalTerms += maxScore;
    });

    const averages: Record<string, number> = {};
    for (const [style, { guessedTerms, totalTerms }] of Object.entries(scores)) {
      averages[style] = guessedTerms / totalTerms;
    }
    return averages;
  });

  // Average Recall Time
  const averageRecallTime = computed(() => {
    if (data.value.length === 0) return 0;
    const diffs = data.value.map((d) => {
      const start = new Date(d.beginTime).getTime();
      const end = new Date(d.endTime).getTime();
      return end - start;
    });
    return diffs.reduce((a, b) => a + b, 0) / diffs.length;
  });

  // Slideshow Items definieren
  const slides = computed(() => [
    { title: "Intro", value: null },
    { title: "Beliebtester Lernstil", value: mostPopularLearningStyle.value },
    { title: "Durchschnitts-Score pro Lernstil", value: averageScorePerLearningStyle.value },
    {title:"description", value: null},
    { title: "Durchschnittliche Recall-Zeit (ms)", value: averageRecallTime.value },
    { title: "Bisherige Besucher", value: visitorCount.value },
  ]);

  // Rotation Mechanismus
  let interval: NodeJS.Timeout | null = null;

  const startRotation = (delay = 20000) => {
    stopRotation();
    
    interval = setInterval(() => {
      $i18n.setLocale('de')

      setTimeout(() => {
          $i18n.setLocale('en')
      }, delay / 2);
      
      // Zur nächsten Slide wechseln
      currentSlide.value = (currentSlide.value + 1) % slides.value.length;
    }, delay);
  };

  const stopRotation = () => {
    if (interval) {
      clearInterval(interval);
      interval = null;
    }
  };

  return {
    // Stats
    mostPopularLearningStyle,
    averageScorePerLearningStyle,
    averageRecallTime,
    visitorCount,

    // Slideshow
    slides,
    currentSlide,
    startRotation,
    stopRotation,
  };
}

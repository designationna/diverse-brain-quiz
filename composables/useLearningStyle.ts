import { ref } from "vue";

type LearningStyle = "visual" | "auditory" | "verbal" | null;

const learningStyle = ref<LearningStyle>(null);

export function useLearningStyle() {
  return {
    learningStyle,
    setLearningStyle: (style: LearningStyle) => {
      learningStyle.value = style;
    },
  };
}

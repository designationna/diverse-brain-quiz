import { ref } from "vue";

type LearningStyle = "visual" | "auditory" | "verbal";

const learningStyle = ref<LearningStyle>("visual");

export function useLearningStyle() {
  return {
    learningStyle,
    setLearningStyle: (style: LearningStyle) => {
      learningStyle.value = style;
    },
  };
}

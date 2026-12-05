import type { QuizQuestion } from "@/Types";
import content from "@/data/replacementQuestions.json";

export const reviewQuestions: QuizQuestion[] = content.map((question, index) => ({
  ...question,
  questionId: `review:v1:${index + 1}`,
}));

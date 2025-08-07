import { MultipleChoiceQuestion } from '@/types/Question';

export function parseMultipleChoice(raw: string): MultipleChoiceQuestion[] {
  const regex = /\d+\.\s\*\*(.*?)\*\*\n\s*a\) (.*?)\n\s*b\) (.*?)\n\s*c\) (.*?)\n\s*d\) (.*?)(?=\n\d+\.|\n\n|\Z)/gs;

  const matches = [...raw.matchAll(regex)];

  return matches.map((match, index) => ({
    id: `q-${index + 1}`,
    question: match[1].trim(),
    options: [match[2], match[3], match[4], match[5]].map((opt) => opt.trim()),
  }));
}

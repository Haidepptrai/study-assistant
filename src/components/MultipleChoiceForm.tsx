import { MultipleChoiceQuestion } from "@/types/Question";
import { Result } from "@/types/Result";

interface Props {
  questions: MultipleChoiceQuestion[];
  answers: { [key: string]: number | null };
  setAnswers: React.Dispatch<
    React.SetStateAction<{ [key: string]: number | null }>
  >;
  results: Result[] | null; // To store results with correctness and explanations
  isSubmitted: boolean; // Track if answers have been submitted
}

const MultipleChoiceForm = ({
  questions,
  answers,
  setAnswers,
  results,
  isSubmitted,
}: Props) => {
  const handleSelect = (qid: string, idx: number) => {
    setAnswers((prev) => ({ ...prev, [qid]: idx }));
  };

  return (
    <div className="space-y-8 mt-12">
      {questions.map((q, qi) => {
        // Find the result for this question based on question index
        const result = results?.find((r) => r.questionIndex === qi);

        return (
          <div
            key={q.id}
            className="bg-gray-800 rounded-xl shadow-lg p-6 border border-white/10"
          >
            <h3 className="text-white font-semibold mb-4">
              {qi + 1}. {q.question}
            </h3>

            <div className="grid gap-3">
              {q.options.map((opt, i) => {
                const isSelected = answers[q.id] === i;
                const isCorrect = result?.correctAnswerIndex === i;

                return (
                  <label
                    key={i}
                    className={`flex items-start space-x-3 p-3 rounded-md cursor-pointer transition-colors border border-white/10 ${
                      isSelected
                        ? "bg-indigo-600 text-white"
                        : "hover:bg-white/10"
                    }`}
                  >
                    <input
                      type="radio"
                      name={q.id}
                      checked={answers[q.id] === i}
                      onChange={() => handleSelect(q.id, i)}
                      className="mt-1 accent-indigo-500"
                    />
                    <span>{opt}</span>

                    {/* Only show feedback after submission */}
                    {isSubmitted && isSelected && (
                      <span
                        className={`ml-2 text-${isCorrect ? "green" : "red"}-500`}
                      >
                        {isCorrect ? "✔" : "❌"}
                      </span>
                    )}
                  </label>
                );
              })}
            </div>

            {/* Explanation: Only show after submission */}
            {isSubmitted && result && (
              <p className="text-gray-300 mt-2">{result.explanation}</p>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default MultipleChoiceForm;

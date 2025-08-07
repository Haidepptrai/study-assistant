import UserPromptInput from "@/components/UserPromptInput";
import MultipleChoiceForm from "@/components/MultipleChoiceForm";
import { parseMultipleChoice } from "@/utils/parseMultipleChoice";
import { handleClientError } from "@/utils/handleClientError";
import { MultipleChoiceQuestion } from "@/types/Question";
import axios from "axios";
import { useState } from "react";
import { parseResults } from "@/utils/parseResults";
import SpinLoader from "@/components/SpinLoader";

const ChatPage = () => {
  const [questions, setQuestions] = useState<MultipleChoiceQuestion[] | null>(
    null
  );
  const [answers, setAnswers] = useState<{ [key: string]: number | null }>({});
  const [results, setResults] = useState<any[] | null>(null); // To store feedback results
  const [isLoading, setIsLoading] = useState(false);
  const [questionCount, setQuestionCount] = useState<number>(5);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handlePromptSubmit = async (input: string) => {
    try {
      setIsLoading(true);
      setQuestions(null);
      const response = await axios.post<string>("/api/generate-questions", {
        contents: input,
        questionCount,
      });

      const raw = response.data;
      const parsed = parseMultipleChoice(raw);
      setQuestions(parsed);

      const initialAnswers = Object.fromEntries(
        parsed.map((q) => [q.id, null])
      );
      setAnswers(initialAnswers);
    } catch (error) {
      handleClientError(error, "Failed to submit prompt");
    }

    setIsLoading(false);
  };

  const handleSubmitAnswers = async () => {
    setIsLoading(true);

    try {
      const response = await axios.post("/api/submit-answers", {
        questions,
        answers,
      });
      const parsedResults = parseResults(response.data.results);

      setIsSubmitted(true);
      setResults(parsedResults);
    } catch (error) {
      handleClientError(error, "Failed to submit answers");
    }

    setIsLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      <section className="pt-24 px-6 max-w-4xl mx-auto">
        <h1 className="text-center text-4xl font-bold mb-8">
          Input your prompt here
        </h1>

        <UserPromptInput onSubmit={handlePromptSubmit} disabled={isLoading} />

        {/* Pills Button for Question Count */}
        <div className="mt-6 flex justify-center gap-4">
          {[5, 10, 15].map((count) => (
            <button
              key={count}
              onClick={() => setQuestionCount(count)}
              disabled={isLoading}
              className={`py-2 px-4 rounded-full text-sm font-semibold transition-all duration-200 ${
                questionCount === count
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
            >
              {count} Questions
            </button>
          ))}
        </div>

        {isLoading && (
          <p className="mt-8 text-center text-gray-400 animate-pulse">
            Generating questions...
          </p>
        )}

        {questions && (
          <div className="mt-12">
            <h2 className="text-2xl font-semibold mb-6">
              AI-Generated Multiple Choice Questions
            </h2>
            <MultipleChoiceForm
              questions={questions}
              answers={answers}
              setAnswers={setAnswers}
              results={results}
              isSubmitted={isSubmitted}
            />

            {/* Submit Button */}
            <div className="mt-8 flex justify-center">
              <button
                onClick={handleSubmitAnswers}
                className="px-6 py-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors mb-10 cursor-pointer"
                disabled={isLoading}
              >
                Submit Answers
              </button>
            </div>
          </div>
        )}
      </section>

      {isLoading && <SpinLoader />}
    </main>
  );
};

export default ChatPage;

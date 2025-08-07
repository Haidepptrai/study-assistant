export const parseResults = (rawResults: string): any[] => {
  // Updated regex to capture question index, correct answer index, and explanation.
  const regex =
    /---\n\n\*\*Question (\d+)\*\*\s+\*\*Correct Answer Index\*\*: (\d+)\s+\*\*Explanation\*\*:\s+([^\n]+(?:\n[^\n]+)*)/g;

  let matches;
  const resultArray = [];

  // Loop to find all matches and extract question, correct answer, and explanation
  while ((matches = regex.exec(rawResults)) !== null) {
    const questionIndex = parseInt(matches[1], 10); // Question index (0-based)
    const correctAnswerIndex = parseInt(matches[2], 10); // Correct answer index (0, 1, 2, or 3)
    const explanation = matches[3]; // Explanation text

    // Push each parsed result into the resultArray
    resultArray.push({
      questionIndex,
      correctAnswerIndex,
      explanation,
    });
  }

  return resultArray;
};

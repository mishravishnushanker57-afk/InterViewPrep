
const summaryPrompt = ({ role, type, questions = [] }) => {
    const interviewData = questions.map((item, index) => ({
        questionNumber: index + 1,
        question: item.question,
        topic: item.topic,
        questionType: item.questionType,
        difficulty: item.difficulty,
        answer: item.userAnswer,
        feedback: item.feedback,
    }));

    return `
You are a senior ${type === "hr" ? "HR" : "Technical"} interviewer.

Prepare a detailed interview performance report.

Candidate Role: ${role}
Interview Type: ${type}

INTERVIEW DATA:
${JSON.stringify(interviewData, null, 2)}

Return VALID JSON only:

{
    "overallScore": 0,
    "strengths": [],
    "weaknesses": [],
    "recommendations": [],
    "summary": ""
}

RULES:
1. overallScore must be between 0 and 100.
2. Evaluate the candidate based on their actual answers.
3. Consider question difficulty and feedback scores.
4. Identify at least 3 strengths where evidence exists.
5. Identify at least 3 weaknesses where evidence exists.
6. Provide exactly 5 practical recommendations.
7. Do not invent skills or experience.
8. Summary should be a concise paragraph covering overall performance.
9. Be honest, constructive and realistic.
10. Return JSON only. No markdown.
`;
};

export default summaryPrompt;

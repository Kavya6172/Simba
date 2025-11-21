import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Box,
  Button,
  List,
  ListItem,
  ListItemText,
  RadioGroup,
  FormControlLabel,
  Radio,
  Typography,
  IconButton,
  CircularProgress
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

export default function QuizDialog({ module, onClose }) {
  const { numQuestions, topics, title } = module;
  const [questions, setQuestions] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null); // {correct, explanation}
  const [finished, setFinished] = useState(false);

  // Generate MCQ questions based on topics
  useEffect(() => {
    const generated = [];
    for (let i = 0; i < numQuestions; i++) {
      const topic = topics[i % topics.length] || "General Concept";

      // Simple example MCQ
      const correctAnswer = `Correct concept about ${topic}`;
      const options = [
        correctAnswer,
        `Partially related to ${topic}`,
        `Incorrect detail about ${topic}`,
        `Unrelated statement`
      ];

      // Shuffle options to avoid always first being correct
      const shuffled = shuffleArray(options);
      generated.push({
        id: i + 1,
        topic,
        question: `Q${i + 1}: Which of the following best describes "${topic}"?`,
        options: shuffled,
        correct: correctAnswer
      });
    }
    setQuestions(generated);
  }, [numQuestions, topics]);

  const currentQuestion = questions[qIndex];

  const handleSubmit = () => {
    if (!currentQuestion || !selectedOption) return;

    setSubmitting(true);

    // Simulate AI thinking
    setTimeout(() => {
      const isCorrect = selectedOption === currentQuestion.correct;
      const explanation = buildExplanation(currentQuestion, isCorrect);

      setFeedback({
        correct: isCorrect,
        explanation
      });
      setSubmitting(false);
    }, 800);
  };

  const handleNext = () => {
    setFeedback(null);
    setSelectedOption("");

    if (qIndex + 1 < questions.length) {
      setQIndex((prev) => prev + 1);
    } else {
      setFinished(true);
    }
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        {title}
        <IconButton onClick={onClose} sx={{ position: "absolute", right: 8, top: 8 }}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        {/* If quiz is finished */}
        {finished ? (
          <Box sx={{ textAlign: "center", py: 3 }}>
            <Typography variant="h6" gutterBottom>
              Quiz Complete 🎉
            </Typography>
            <Typography variant="body2">
              Great job! You can close this window or review the module again later.
            </Typography>
          </Box>
        ) : !currentQuestion ? (
          <Box sx={{ textAlign: "center", py: 3 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Box>
            {/* Question */}
            <Typography variant="subtitle1" sx={{ mb: 1 }}>
              {currentQuestion.question}
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: "block" }}>
              Topic: {currentQuestion.topic}
            </Typography>

            {/* Options */}
            <RadioGroup
              value={selectedOption}
              onChange={(e) => setSelectedOption(e.target.value)}
            >
              {currentQuestion.options.map((opt, idx) => (
                <FormControlLabel
                  key={idx}
                  value={opt}
                  control={<Radio />}
                  label={opt}
                />
              ))}
            </RadioGroup>

            {/* Feedback section */}
            {feedback && (
              <Box
                sx={{
                  mt: 2,
                  p: 2,
                  borderRadius: 2,
                  border: "1px solid",
                  borderColor: feedback.correct ? "success.main" : "error.main",
                  bgcolor: feedback.correct ? "success.light" : "error.light"
                }}
              >
                <Typography variant="subtitle2">
                  {feedback.correct ? "✅ Correct!" : "❌ Not quite right."}
                </Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>
                  {feedback.explanation}
                </Typography>
              </Box>
            )}

            {/* Buttons */}
            <Box sx={{ mt: 3, display: "flex", justifyContent: "flex-end", gap: 1 }}>
              {!feedback ? (
                <Button
                  variant="contained"
                  onClick={handleSubmit}
                  disabled={!selectedOption || submitting}
                >
                  {submitting ? "Checking..." : "Submit Answer"}
                </Button>
              ) : (
                <Button variant="contained" onClick={handleNext}>
                  {qIndex + 1 < questions.length ? "Next Question" : "Finish"}
                </Button>
              )}
            </Box>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
}

/** Helper: shuffle an array */
function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Helper: build explanation text */
function buildExplanation(question, isCorrect) {
  const base = `This question is about the topic "${question.topic}". The best option is: "${question.correct}".`;

  if (isCorrect) {
    return (
      base +
      " Your choice correctly captures the core idea of the topic. In practice, you should remember the key properties and typical use cases connected to this concept."
    );
  } else {
    return (
      base +
      " The option you chose is either partially related or incorrect. Review the main definition and examples of this topic to strengthen your understanding."
    );
  }
}
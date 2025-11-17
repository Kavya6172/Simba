import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Box,
  TextField,
  IconButton,
  Button,
  List,
  ListItem,
  ListItemText,
  CircularProgress
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

/*
 Behavior:
 - On open, generate N questions (simple round-robin or random from topics)
 - Show AI "asks question" messages, student types answer, then AI replies with "correct/answer + explanation"
 - Use small delays to simulate typing
*/

export default function QuizDialog({ module, onClose }) {
  const { numQuestions, topics } = module;
  const [messages, setMessages] = useState([]); // {from: 'ai'|'student', text}
  const [qIndex, setQIndex] = useState(0);
  const [input, setInput] = useState("");
  const [waiting, setWaiting] = useState(false);
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    // prepare questions
    const qs = [];
    for (let i = 0; i < numQuestions; i++) {
      const topic = topics[i % topics.length] || "General";
      qs.push(`Q${i + 1}: Explain key concept about "${topic}".`);
    }
    setQuestions(qs);

    // start after small delay
    setTimeout(() => {
      setMessages([{ from: "ai", text: `Welcome! Starting "${module.title}". I'll ask ${numQuestions} questions.` }]);
      setTimeout(() => askQuestion(0, qs), 700);
    }, 300);

    // eslint-disable-next-line
  }, []);

  const askQuestion = (idx, qs = questions) => {
    if (idx >= qs.length) {
      setMessages((m) => [...m, { from: "ai", text: "Quiz complete — good job!" }]);
      return;
    }
    setQIndex(idx);
    setMessages((m) => [...m, { from: "ai", text: qs[idx] }]);
  };

  const handleSubmitAnswer = () => {
    if (!input.trim()) return;
    const answer = input.trim();
    setMessages((m) => [...m, { from: "student", text: answer }]);
    setInput("");
    setWaiting(true);

    // simulate AI processing
    setTimeout(() => {
      // mock evaluation/explanation
      const explanation = `Good attempt. Here's an explanation for the question on "${topics[qIndex % topics.length] || 'topic'}". Key points: 1) ... 2) ... 3) ...`;
      setMessages((m) => [...m, { from: "ai", text: `Answer: (sample) — ${explanation}` }]);
      setWaiting(false);
      // next question after small delay
      setTimeout(() => {
        const next = qIndex + 1;
        if (next < numQuestions) {
          askQuestion(next);
        } else {
          setMessages((m) => [...m, { from: "ai", text: "That's all — well done!"}]);
        }
      }, 800);
    }, 900 + Math.random() * 500);
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        {module.title}
        <IconButton onClick={onClose} sx={{ position: "absolute", right: 8, top: 8 }}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <List sx={{ maxHeight: 400, overflow: "auto" }}>
          {messages.map((m, i) => (
            <ListItem key={i} sx={{ justifyContent: m.from === "ai" ? "flex-start" : "flex-end" }}>
              <ListItemText primary={m.text} secondary={m.from === "ai" ? "AI" : "You"} />
            </ListItem>
          ))}
          {waiting && (
            <ListItem>
              <CircularProgress size={18} /> <Box sx={{ ml: 1 }}>AI thinking...</Box>
            </ListItem>
          )}
        </List>

        <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
          <TextField
            fullWidth
            placeholder="Type your answer..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") handleSubmitAnswer(); }}
          />
          <Button variant="contained" onClick={handleSubmitAnswer} disabled={waiting}>Send</Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}

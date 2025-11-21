// src/components/ModuleCard.jsx
import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
  CardActions,
  Button
} from "@mui/material";

export default function ModuleCard({
  module,
  onOpenQuiz,
  showQuizButton = true,
  onEdit,
  onDelete
}) {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6">{module.title}</Typography>
        <Typography variant="subtitle2">
          {module.subject} — {module.moduleName}
        </Typography>

        <Box sx={{ mt: 1, display: "flex", gap: 1, flexWrap: "wrap" }}>
          {module.topics.slice(0, 6).map((t, i) => (
            <Chip key={i} label={t} size="small" />
          ))}
        </Box>

        <Typography variant="caption" display="block" sx={{ mt: 1 }}>
          {module.dateFrom} to {module.dateTo} • {module.numQuestions} questions • Batch:{" "}
          {module.batch}
        </Typography>
      </CardContent>

      <CardActions sx={{ justifyContent: "space-between" }}>
        {/* Left side: Quiz button (for students only) */}
        {showQuizButton && onOpenQuiz && (
          <Button size="small" onClick={() => onOpenQuiz(module)}>
            Start Quiz
          </Button>
        )}

        {/* Right side: Edit/Delete (for faculty when props provided) */}
        <Box sx={{ ml: "auto", display: "flex", gap: 1 }}>
          {onEdit && (
            <Button size="small" variant="outlined" onClick={onEdit}>
              Edit
            </Button>
          )}
          {onDelete && (
            <Button
              size="small"
              color="error"
              variant="outlined"
              onClick={onDelete}
            >
              Delete
            </Button>
          )}
        </Box>
      </CardActions>
    </Card>
  );
}

import React, { useState } from "react";
import { observer } from "mobx-react-lite";
import { Box, Typography } from "@mui/material";
import store from "../stores/ModuleStore";
import ModuleCard from "./ModuleCard";
import QuizDialog from "./QuizDialog";

const StudentDashboard = observer(() => {
  const [activeModule, setActiveModule] = useState(null);

  const modules = store.filteredForStudent;

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 2 }}>Student View — Modules for your batch</Typography>
      {modules.length === 0 && <Typography>No modules for your batch yet.</Typography>}
      {modules.map((m) => (
        <ModuleCard key={m.id} module={m} onOpenQuiz={(mod) => setActiveModule(mod)} />
      ))}

      {activeModule && <QuizDialog module={activeModule} onClose={() => setActiveModule(null)} />}
    </Box>
  );
});

export default StudentDashboard;

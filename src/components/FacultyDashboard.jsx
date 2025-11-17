import React, { useState } from "react";
import { observer } from "mobx-react-lite";
import { Box, Button, Typography } from "@mui/material";
import ModuleForm from "./ModuleForm";
import ModuleCard from "./ModuleCard";
import store from "../stores/ModuleStore";

const FacultyDashboard = observer(() => {
  const [open, setOpen] = useState(false);

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
        <Typography variant="h5">Faculty: Create Weekly AI Modules</Typography>
        <Button variant="contained" onClick={() => setOpen(true)}>Create Module</Button>
      </Box>

      {store.modules.length === 0 ? <Typography>No modules yet. Create one!</Typography> :
        store.modules.map((m) => <ModuleCard key={m.id} module={m} onOpenQuiz={() => store.setToast({severity: "info", message: "Switch to student view to try the quiz"})} />)
      }

      <ModuleForm open={open} onClose={() => setOpen(false)} />
    </Box>
  );
});

export default FacultyDashboard;

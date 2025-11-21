// src/components/FacultyDashboard.jsx
import React, { useState } from "react";
import { observer } from "mobx-react-lite";
import { Box, Button, Typography } from "@mui/material";
import ModuleForm from "./ModuleForm";
import ModuleCard from "./ModuleCard";
import store from "../stores/ModuleStore";

const FacultyDashboard = observer(() => {
  const [open, setOpen] = useState(false);
  const [editingModule, setEditingModule] = useState(null);

  const handleCreate = () => {
    setEditingModule(null);  // create mode
    setOpen(true);
  };

  const handleEdit = (module) => {
    setEditingModule(module); // edit mode
    setOpen(true);
  };

  const handleCloseForm = () => {
    setOpen(false);
    setEditingModule(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this module?")) {
      store.deleteModule(id);
    }
  };

  return (
    <Box>
      {/* Header row */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
          flexWrap: "wrap",
          gap: 2
        }}
      >
        <Typography variant="h5">Faculty: Manage Weekly AI Quiz Modules</Typography>
        <Button variant="contained" onClick={handleCreate}>
          Create Module
        </Button>
      </Box>

      {/* Modules list */}
      {store.modules.length === 0 ? (
        <Typography>No modules yet. Create one!</Typography>
      ) : (
        store.modules.map((m) => (
          <ModuleCard
            key={m.id}
            module={m}
            showQuizButton={false}    // Faculty should not start quiz
            onEdit={() => handleEdit(m)}
            onDelete={() => handleDelete(m.id)}
          />
        ))
      )}

      {/* Module form dialog (create + edit) */}
      <ModuleForm
        open={open}
        onClose={handleCloseForm}
        editingModule={editingModule}   // null = create, object = edit
      />
    </Box>
  );
});

export default FacultyDashboard;

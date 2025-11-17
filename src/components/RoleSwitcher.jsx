import React from "react";
import { observer } from "mobx-react-lite";
import { ToggleButtonGroup, ToggleButton, Box } from "@mui/material";
import store from "../stores/ModuleStore";

const RoleSwitcher = observer(() => {
  const handle = (e, val) => {
    if (val) store.setRole(val);
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
      <ToggleButtonGroup value={store.role} exclusive onChange={handle}>
        <ToggleButton value="faculty">Faculty View</ToggleButton>
        <ToggleButton value="student">Student View</ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );
});

export default RoleSwitcher;

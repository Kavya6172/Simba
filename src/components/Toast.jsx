import React from "react";
import { Alert, Snackbar } from "@mui/material";
import { observer } from "mobx-react-lite";
import store from "../stores/ModuleStore";

const Toast = observer(() => {
  const t = store.toast;
  return (
    <Snackbar open={!!t} anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
      {t ? <Alert severity={t.severity || "info"}>{t.message}</Alert> : null}
    </Snackbar>
  );
});

export default Toast;

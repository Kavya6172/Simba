import React from "react";
import { ThemeProvider } from "@mui/material/styles";
import theme from "./theme";
import Layout from "./components/Layout";
import RoleSwitcher from "./components/RoleSwitcher";
import FacultyDashboard from "./components/FacultyDashboard";
import StudentDashboard from "./components/StudentDashboard";
import Toast from "./components/Toast";
import { observer } from "mobx-react-lite";
import store from "./stores/ModuleStore";

const App = observer(() => {
  return (
    <ThemeProvider theme={theme}>
      <Layout>
        <RoleSwitcher />
        {store.role === "faculty" ? <FacultyDashboard /> : <StudentDashboard />}
        <Toast />
      </Layout>
    </ThemeProvider>
  );
});

export default App;

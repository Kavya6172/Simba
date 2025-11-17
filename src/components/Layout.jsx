import React from "react";
import { Container, AppBar, Toolbar, Typography, Box } from "@mui/material";
import logo from '../assets/logo.png';


export default function Layout({ children }) {
  return (
    <>
      <AppBar position="static">
        <Toolbar>
          {/* 🔹 Logo and title side by side */}
          <Box display="flex" alignItems="center">
            <img
              src={logo}          // ✅ Place your logo in public/logo.png
              alt="Simba Logo"
              style={{
                width: 40,
                height: 40,
                marginRight: 10,
                borderRadius: "50%",   // optional - makes it circular
              }}
            />
            <Typography variant="h6" component="div">
              SIMBA
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>

      <Container sx={{ mt: 3 }}>{children}</Container>
    </>
  );
}

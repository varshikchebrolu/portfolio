import React, { useEffect } from "react";
import { Box } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import "./App.css";
import theme, { tokens } from "./theme";
import Content from "./components/structure/Content";
import Header from "./components/structure/Header";
import Footer from "./components/structure/Footer";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Resume from "./components/elements/Resume";
import Contact from "./components/elements/Contact";
import Writing from "./components/elements/Writing";
import Article from "./components/elements/Article";
import { inject } from "@vercel/analytics";
import { captureUtm } from "./utils/analytics";

function App() {
  inject();

  // Capture utm_* params from tagged links (e.g. per-application URLs) so
  // visits can be attributed to their source. See src/utils/analytics.js.
  useEffect(() => {
    captureUtm();
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          background: tokens.bg,
          minHeight: "100vh",
        }}
      >
        <Router>
          <Header />
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Content />
                  <Contact />
                </>
              }
            />
            <Route path="/resume" element={<Resume />} />
            <Route path="/writing" element={<Writing />} />
            <Route path="/writing/:slug" element={<Article />} />
          </Routes>
          <Footer />
        </Router>
      </Box>
    </ThemeProvider>
  );
}

export default App;

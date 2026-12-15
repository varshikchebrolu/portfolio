import React, { useEffect } from "react";
import { Box, Chip, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import { tokens } from "../../theme";
import articles from "../../content/articles";
import { trackEvent } from "../../utils/analytics";

// Writing index: lists every article from src/content/articles.js.
export default function Writing() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    trackEvent("writing_index_view");
  }, []);

  return (
    <Section id="writing" sx={{ minHeight: "100vh", pt: { xs: "7rem", md: "8rem" } }}>
      <SectionHeading kicker="Writing" title="Articles" />
      <Typography
        sx={{
          color: tokens.textMuted,
          fontSize: "1.05rem",
          lineHeight: 1.7,
          maxWidth: "42rem",
          mx: "auto",
          textAlign: "center",
          mb: "3rem",
        }}
      >
        Notes on what I build and what it teaches me — full-stack product
        engineering, and my expansion into applied AI.
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
          maxWidth: "820px",
          mx: "auto",
        }}
      >
        {articles.map((article) => (
          <Box
            key={article.slug}
            onClick={() => navigate(`/writing/${article.slug}`)}
            sx={{
              cursor: "pointer",
              p: { xs: "1.5rem", md: "2rem" },
              background: tokens.surface,
              border: `1px solid ${tokens.border}`,
              borderRadius: "18px",
              transition: "transform 0.25s ease, border-color 0.25s ease",
              "&:hover": {
                transform: "translateY(-4px)",
                borderColor: tokens.primary,
              },
            }}
          >
            <Typography sx={{ color: tokens.textMuted, fontSize: "0.85rem", mb: "0.5rem" }}>
              {article.date} · {article.readingTime}
            </Typography>
            <Typography
              component="h3"
              sx={{ color: tokens.text, fontSize: "1.4rem", fontWeight: 800, lineHeight: 1.3, mb: "0.75rem" }}
            >
              {article.title}
            </Typography>
            <Typography sx={{ color: tokens.textMuted, lineHeight: 1.7, mb: "1rem" }}>
              {article.description}
            </Typography>
            <Box sx={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
              {article.tags.map((tag) => (
                <Chip
                  key={tag}
                  label={tag}
                  size="small"
                  sx={{
                    color: tokens.accent,
                    border: `1px solid ${tokens.border}`,
                    background: "rgba(155,109,255,0.1)",
                    fontWeight: 600,
                  }}
                />
              ))}
            </Box>
          </Box>
        ))}
      </Box>
    </Section>
  );
}

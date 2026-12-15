import React, { useEffect } from "react";
import { Box, Button, Chip, Typography } from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import { useNavigate, useParams } from "react-router-dom";
import { tokens, gradientText } from "../../theme";
import { getArticle } from "../../content/articles";
import { trackEvent } from "../../utils/analytics";

// Single article page at /writing/:slug, rendered from
// src/content/articles.js.
export default function Article() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const article = getArticle(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (article) trackEvent("article_view", { slug: article.slug });
  }, [article]);

  if (!article) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "1.5rem",
          px: "1.5rem",
          background: tokens.bg,
        }}
      >
        <Typography component="h1" sx={{ fontSize: "2rem", fontWeight: 800, ...gradientText }}>
          Article not found
        </Typography>
        <Button
          variant="outlined"
          startIcon={<ArrowBackRoundedIcon />}
          onClick={() => navigate("/writing")}
          sx={{ borderRadius: "999px", color: tokens.text, borderColor: tokens.border }}
        >
          Back to Writing
        </Button>
      </Box>
    );
  }

  return (
    <Box
      component="article"
      sx={{
        minHeight: "100vh",
        pt: { xs: "7rem", md: "8rem" },
        pb: "5rem",
        px: { xs: "1.25rem", md: "2rem" },
        background: `radial-gradient(900px 500px at 50% 0%, rgba(${tokens.glow},0.12), transparent 60%), ${tokens.bg}`,
      }}
    >
      <Box sx={{ maxWidth: "760px", mx: "auto" }}>
        <Button
          startIcon={<ArrowBackRoundedIcon />}
          onClick={() => navigate("/writing")}
          sx={{ color: tokens.textMuted, mb: "2rem", "&:hover": { color: tokens.text, background: "transparent" } }}
        >
          All articles
        </Button>

        <Typography sx={{ color: tokens.textMuted, fontSize: "0.9rem", mb: "0.75rem" }}>
          {article.date} · {article.readingTime} · Varshik Chebrolu
        </Typography>
        <Typography
          component="h1"
          sx={{ fontSize: { xs: "2rem", md: "2.75rem" }, fontWeight: 800, lineHeight: 1.15, mb: "1.25rem", ...gradientText }}
        >
          {article.title}
        </Typography>
        <Box sx={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", mb: "2.5rem" }}>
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

        {article.sections.map((section, i) => (
          <Box key={i} sx={{ mb: "2rem" }}>
            {section.heading && (
              <Typography
                component="h2"
                sx={{ color: tokens.text, fontSize: "1.5rem", fontWeight: 800, mb: "1rem" }}
              >
                {section.heading}
              </Typography>
            )}
            {section.paragraphs.map((paragraph, j) => (
              <Typography
                key={j}
                sx={{ color: tokens.textMuted, fontSize: "1.08rem", lineHeight: 1.85, mb: "1.25rem" }}
              >
                {paragraph}
              </Typography>
            ))}
          </Box>
        ))}

        <Box
          sx={{
            mt: "3.5rem",
            p: "1.75rem",
            background: tokens.surface,
            border: `1px solid ${tokens.border}`,
            borderRadius: "18px",
            textAlign: "center",
          }}
        >
          <Typography sx={{ color: tokens.text, fontWeight: 700, fontSize: "1.1rem", mb: "0.5rem" }}>
            I'm a full-stack engineer expanding into applied AI — and open to opportunities.
          </Typography>
          <Typography sx={{ color: tokens.textMuted, mb: "1.25rem" }}>
            If this kind of work is what your team needs, let's talk.
          </Typography>
          <Button
            variant="contained"
            onClick={() => {
              trackEvent("contact_click", { location: "article_footer", slug: article.slug });
              navigate("/");
              setTimeout(() => {
                const el = document.getElementById("contact");
                if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
              }, 150);
            }}
            sx={{
              px: "1.75rem",
              py: "0.7rem",
              borderRadius: "999px",
              color: "#ffffff",
              background: tokens.gradient,
              "&:hover": { background: tokens.gradient, transform: "translateY(-2px)" },
              transition: "transform 0.25s ease",
            }}
          >
            Get in touch
          </Button>
        </Box>
      </Box>
    </Box>
  );
}

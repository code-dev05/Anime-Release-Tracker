import { createTheme } from "@mui/material/styles";

const COLORS = {
  deepVoid: "#0A0F0D",
  subtleMidnight: "#1F2A34",
  featherGrey: "#E3E8F2",
  lotusGreen: "#6DF1C8",
  lotusGreenHover: "#54d4ac",
  coolMistBlue: "#93B3FE",
};

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: COLORS.lotusGreen,
      contrastText: COLORS.deepVoid,
    },
    secondary: {
      main: COLORS.coolMistBlue,
    },
    background: {
      default: COLORS.deepVoid,
      paper: COLORS.subtleMidnight,
    },
    text: {
      primary: COLORS.featherGrey,
      secondary: "rgba(227,232,242,0.8)",
    },
  },
});

export { theme, COLORS };

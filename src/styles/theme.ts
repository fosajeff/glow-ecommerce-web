import { createSystem, defineConfig, defaultConfig } from "@chakra-ui/react";
import { chakra_theme_colors } from "./colors";

const customConfig = defineConfig({
  theme: {
    tokens: {
      colors: {
        ...chakra_theme_colors,
        primary: { value: "#3A6E3D" },
        secondary: { value: "#E8F2E5" },
      },
    },
    // breakpoints: {
    //   sm: "320px",
    //   md: "768px",
    //   lg: "960px",
    //   xl: "1200px",
    //   "2xl": "1500px",
    // },
  },
  globalCss: {
    "html, body": {
      margin: 0,
      padding: 0,
      // bg: "#E8F2E5",
      bg: "#fff",
      fontFamily: "var(--font-raleway)",
      scrollbarWidth: "thin",
      scrollbarColor: "#3A6E3D",
    },
  },
});

// Create the system with your custom config
const system = createSystem(defaultConfig, customConfig);

export default system;

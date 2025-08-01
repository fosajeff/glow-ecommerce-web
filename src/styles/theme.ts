import { createSystem, defineConfig, defaultConfig } from "@chakra-ui/react";
import { chakra_theme_colors } from "./colors";

const customConfig = defineConfig({
  theme: {
    tokens: {
      colors: {
        ...chakra_theme_colors,
        // primary: { value: "#97a97c" },
        // secondary: { value: "#e1f8ea" },
        primary: { value: "#97a97c" },
        secondary: { value: "#e9f5db" },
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
      // bg: "#e9f5db",
      bg: "#fff",
      fontFamily: "var(--font-raleway)",
      scrollbarWidth: "thin",
      scrollbarColor: "#97a97c",
    },
  },
});

// Create the system with your custom config
const system = createSystem(defaultConfig, customConfig);

export default system;

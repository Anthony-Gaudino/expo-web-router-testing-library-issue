import type { Config } from "@jest/types";

const config: Config.InitialOptions = {
  preset: "jest-expo/web",
  testMatch: [
    "<rootDir>/app/__tests__/**/*.test.(js|ts|tsx)",
    "<rootDir>/components/__tests__/**/*.test.(js|ts|tsx)",
  ],
  moduleNameMapper: {
    "\\.(css|less)$": "identity-obj-proxy",
  },
  transformIgnorePatterns: [
    "node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@sentry/react-native|native-base|react-native-svg)",
  ],
  testEnvironmentOptions: { customExportConditions: [""] },
};

export default config;

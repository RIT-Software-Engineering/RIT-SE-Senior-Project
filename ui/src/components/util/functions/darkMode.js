import uiConfig from "../../../config/uiConfig";

export const normalizeDarkModePreference = (preference) => {
  const value = String(preference).trim();

  if (["true", "1", "dark"].includes(value)) {
    return "dark";
  }

  if (["false", "0", "light"].includes(value)) {
    return "light";
  }

  if (value === "browser") {
    return "browser";
  }

  return uiConfig.defaultTheme;
};

export const resolveDarkMode = (preference) => {
  const normalized = normalizeDarkModePreference(preference);

  if (normalized === "dark") return true;
  if (normalized === "light") return false;

  return window.matchMedia("(prefers-color-scheme: dark)").matches;
};

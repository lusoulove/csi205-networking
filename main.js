"use strict";

const toggle = document.getElementById("theme-toggle");
const root = document.documentElement;
const preference = window.matchMedia("(prefers-color-scheme: dark)");

function readTheme() {
  try {
    return localStorage.getItem("portfolioTheme");
  } catch {
    return null;
  }
}

function showTheme(dark) {
  root.dataset.theme = dark ? "dark" : "light";
  toggle.setAttribute("aria-pressed", String(dark));
}

const saved = readTheme();
showTheme(saved === "dark" || (saved === null && preference.matches));
toggle.hidden = false;

toggle.addEventListener("click", () => {
  const dark = root.dataset.theme !== "dark";
  showTheme(dark);
  try {
    localStorage.setItem("portfolioTheme", dark ? "dark" : "light");
  } catch {
    // The current theme remains visible if storage is unavailable.
  }
});

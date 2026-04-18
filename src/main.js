const copyMessage = "El contenido esta protegido de forma basica. El codigo oficial se comparte por GitHub.";

document.addEventListener("contextmenu", (event) => {
  event.preventDefault();
});

document.addEventListener("dragstart", (event) => {
  event.preventDefault();
});

document.addEventListener("copy", (event) => {
  event.preventDefault();
  if (event.clipboardData) {
    event.clipboardData.setData("text/plain", copyMessage);
  }
});

document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  const blockedShortcuts =
    (event.ctrlKey || event.metaKey) && ["c", "u", "s"].includes(key);
  const blockedInspectKeys = key === "f12" || ((event.ctrlKey || event.metaKey) && event.shiftKey && ["i", "j"].includes(key));

  if (blockedShortcuts || blockedInspectKeys) {
    event.preventDefault();
  }
});

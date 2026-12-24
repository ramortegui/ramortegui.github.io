document.getElementById("footnote-year").textContent = new Date().getFullYear();

// Browsers restrict manifest requests when index.html is opened from disk.
if (location.protocol === "https:" || location.protocol === "http:") {
  const manifest = document.createElement("link");
  manifest.rel = "manifest";
  manifest.href = "images/favicon/manifest.json";
  document.head.append(manifest);
}

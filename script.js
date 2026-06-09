console.log("Portfolio loaded successfully");

// Ensure links open safely
document.querySelectorAll("a").forEach(link => {
  if (link.href.startsWith("http")) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
});
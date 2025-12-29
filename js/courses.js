const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".course-card");

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();

  cards.forEach((card) => {
    const title = card.dataset.title.toLowerCase();
    card.style.display = title.includes(value) ? "block" : "none";
  });
});

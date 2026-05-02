// FILTER FUNCTION
function filterProjects(category) {
  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    if (category === "all") {
      card.style.display = "block";
    } else {
      if (card.classList.contains(category)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    }
  });
}

// ACTIVE BUTTON HIGHLIGHT
const buttons = document.querySelectorAll(".filters button");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    // remove active from all
    buttons.forEach(btn => btn.classList.remove("active"));

    // add active to clicked
    button.classList.add("active");
  });
});
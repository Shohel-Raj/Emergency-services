  // Select the parent container
  const cardContainer = document.getElementById("card");

  // Event delegation
  cardContainer.addEventListener("click", function (e) {
    // Find the closest card
    const card = e.target.closest("div.bg-white.shadow");
    
    // If click is inside a card
    if (card && cardContainer.contains(card)) {
      const title = card.querySelector("h2").innerText;
      alert(title);
    }
  });

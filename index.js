// Select the parent container
  const cardContainer = document.getElementById("card");

  // Event delegation
  cardContainer.addEventListener("click", function (e) {
    // If Copy button is clicked
    if (e.target.closest("#copy")) {
      const card = e.target.closest("div.bg-white.shadow");
      const textToCopy = card.querySelector("h3").innerText;

      navigator.clipboard.writeText(textToCopy)
        .then(() => {
          alert("Copied: " + textToCopy);
        })
        .catch(err => {
          console.error("Failed to copy text: ", err);
        });
    }

    // If Call button is clicked
    if (e.target.closest("#call")) {
      const card = e.target.closest("div.bg-white.shadow");
      const number = card.querySelector("h3").innerText;

      alert("Calling " + number + " ... 📞");
    }
  });
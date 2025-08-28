// Select the parent container
  const cardContainer = document.getElementById("card");
  const copyCountValue= document.getElementById("copyCount")
  const favCountValue= document.getElementById("fav-value")
  const callCoin  = document.getElementById("callCoin")

  // Event delegation
  cardContainer.addEventListener("click", function (e) {
    // If Copy button is clicked
    if (e.target.closest("#copy")) {
      const card = e.target.closest("div.bg-white.shadow");
      const textToCopy = card.querySelector("h3").innerText;
      const avaiableCopy = Number(copyCountValue.innerText)
      
      const updateVAlueCopy =avaiableCopy+1;
     

      navigator.clipboard.writeText(textToCopy)
        .then(() => {
          alert("Copied: " + textToCopy);
          copyCountValue.innerText = updateVAlueCopy;

        })
        .catch(err => {
          console.error("Failed to copy text: ", err);
        });
    }
    if(e.target.closest("#heart")){
        const avaiablefav = Number(favCountValue.innerText)
         const updateVAluefav =avaiablefav+1;
        alert("heart")
        favCountValue.innerText = updateVAluefav;
    }

    // If Call button is clicked
    if (e.target.closest("#call")) {
      const card = e.target.closest("div.bg-white.shadow");
      const number = card.querySelector("h3").innerText;
      const avaiableCoin = Number(callCoin.innerText)
      if(avaiableCoin<20){
        alert("no value added")
      }else{
        alert("Calling " + number + " ... 📞");
        callCoin.innerText= avaiableCoin-20;
      }

      
    }
  });
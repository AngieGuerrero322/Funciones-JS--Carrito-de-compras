function filtrar(tipo) {
  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    if (tipo === "todas") {
      card.style.display = "flex";
    } else {
      if (card.dataset.tipo === "vocal") {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    }
  });
} 
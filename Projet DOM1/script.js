function updateTotal() {
  let total = 0;
  document.querySelectorAll(".cart-item").forEach(item => {
    let price = parseFloat(item.querySelector(".price").dataset.price);
    let qty = parseInt(item.querySelector(".qty").textContent);
    total += price * qty;
  });
  document.getElementById("total-price").textContent = total.toFixed(2) + " €";
}

// Gestion des boutons + et -
document.querySelectorAll(".plus").forEach(btn => {
  btn.addEventListener("click", () => {
    let qtySpan = btn.parentElement.querySelector(".qty");
    qtySpan.textContent = parseInt(qtySpan.textContent) + 1;
    updateTotal();
  });
});

document.querySelectorAll(".minus").forEach(btn => {
  btn.addEventListener("click", () => {
    let qtySpan = btn.parentElement.querySelector(".qty");
    let current = parseInt(qtySpan.textContent);
    if (current > 1) {
      qtySpan.textContent = current - 1;
      updateTotal();
    }
  });
});

// Suppression d'articles
document.querySelectorAll(".delete").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.closest(".cart-item").remove();
    updateTotal();
  });
});

// Bouton cœur (like)
document.querySelectorAll(".heart").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("liked");
  });
});

// Initialisation du total
updateTotal();

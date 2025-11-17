function searchCars(event) {
  event.preventDefault();

  const input = document.getElementById("searchInput").value.toLowerCase().trim();
  const allCars = document.querySelectorAll(".car-card");
  const paginationButtons = document.querySelectorAll(".page-btn");
  const carListContainer = document.getElementById("carList");

  // Always show all cars during search
  allCars.forEach(card => (card.style.display = "none"));

  let visibleCount = 0;
  allCars.forEach(card => {
    const carText = card.innerText.toLowerCase();
    if (carText.includes(input)) {
      card.style.display = "block";
      visibleCount++;
    }
  });

  // Hide pagination while searching
  const paginationContainer = document.querySelector(".container.text-center.my-4");
  if (input !== "") {
    if (paginationContainer) paginationContainer.style.display = "none";
  } else {
    if (paginationContainer) paginationContainer.style.display = "block";
  }

  // No results message
  let noResultMsg = document.getElementById("noResultMsg");
  if (!noResultMsg) {
    noResultMsg = document.createElement("p");
    noResultMsg.id = "noResultMsg";
    noResultMsg.className = "text-center mt-4 text-muted";
    carListContainer.parentNode.insertBefore(noResultMsg, carListContainer.nextSibling);
  }

  if (visibleCount === 0 && input !== "") {
    noResultMsg.textContent = "No cars found matching your search.";
  } else {
    noResultMsg.textContent = "";
  }
}






// product.js (or <script> ... </script> before </body>)
// Safe shuffle + pagination that always displays exactly 9 cards per page
document.addEventListener("DOMContentLoaded", function () {
  const container = document.getElementById("carList");
  if (!container) return;

  // Grab original .car-card nodes and create a master array of clones (so originals remain intact)
  const originalCards = Array.from(container.querySelectorAll(".car-card"));
  if (originalCards.length === 0) return;

  const masterClones = originalCards.map(card => card.cloneNode(true)); // deep clone
  const cardsPerPage = 9;

  // Fisher-Yates shuffle (more reliable than sort(() => Math.random()-0.5))
  function shuffle(array) {
    const a = array.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Display page (1-based)
  function showPage(page) {
    container.innerHTML = ""; // clear existing items

    // Shuffle a fresh copy of the master clones
    const shuffled = shuffle(masterClones);

    // Build exactly `cardsPerPage` items for this page, wrapping if necessary
    const startIndex = (page - 1) * cardsPerPage;
    const pageCards = [];
    for (let i = 0; i < cardsPerPage; i++) {
      // Use modulo to wrap around the shuffled array
      const idx = (startIndex + i) % shuffled.length;
      // Append a fresh clone of the clone to keep DOM completely separate
      pageCards.push(shuffled[idx].cloneNode(true));
    }

    // Append with a small staggered animation
    let delay = 0;
    pageCards.forEach(card => {
      card.style.opacity = "0";
      card.style.transform = "translateY(30px)";
      // ensure transition is reset (avoid double transitions)
      card.style.transition = "none";
      // Append immediately (so layout is stable)
      container.appendChild(card);

      // Force reflow to ensure transition runs
      void card.offsetWidth;

      // then animate
      setTimeout(() => {
        card.style.transition = "all 0.45s cubic-bezier(.2,.8,.2,1)";
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
      }, delay + 50);

      delay += 80;
    });
  }

  // Wire pagination buttons (expects .page-btn elements with data-page)
  const pageButtons = Array.from(document.querySelectorAll(".page-btn"));
  if (pageButtons.length === 0) {
    // If no buttons present, show page 1
    showPage(1);
    return;
  }

  pageButtons.forEach(btn => {
    btn.addEventListener("click", function () {
      const page = parseInt(this.dataset.page) || 1;
      showPage(page);

      // update active styles
      pageButtons.forEach(b => b.classList.remove("btn-dark", "active"));
      this.classList.add("btn-dark", "active");
    });
  });

  // Show default page 1 on load and mark first button active
  showPage(1);
  if (pageButtons[0]) pageButtons[0].classList.add("btn-dark", "active");
});





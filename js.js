const instrumentsArr = [
  { category: "woodwinds", instrument: "Flute", price: 500 },
  { category: "woodwinds", instrument: "Clarinet", price: 200 },
  { category: "woodwinds", instrument: "Oboe", price: 4000 },
  { category: "brass", instrument: "Trumpet", price: 200 },
  { category: "brass", instrument: "Trombone", price: 300 },
  { category: "brass", instrument: "French Horn", price: 4300 },
  { category: "percussion", instrument: "Drum Set", price: 500 },
  { category: "percussion", instrument: "Xylophone", price: 3000 },
  { category: "percussion", instrument: "Cymbals", price: 200 },
  { category: "percussion", instrument: "Marimba", price: 3000 }
];

const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const sortSelect = document.getElementById("sort");
const productsContainer = document.querySelector(".products-container");

function render() {
  const q = searchInput.value.toLowerCase();
  const cat = categorySelect.value;
  const sort = sortSelect.value;

  let list = instrumentsArr.filter(i => {
    const matchCat = cat === "all" || i.category === cat;
    const matchSearch = i.instrument.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  if (sort === "asc") list.sort((a, b) => a.price - b.price);
  if (sort === "desc") list.sort((a, b) => b.price - a.price);

  if (list.length === 0) {
    productsContainer.innerHTML = `<p class="empty">No instruments found.</p>`;
    return;
  }

  productsContainer.innerHTML = list.map(({ instrument, price }) => `
    <div class="card">
      <h2>${instrument}</h2>
      <p>$${price.toLocaleString()}</p>
    </div>
  `).join("");
}

searchInput.addEventListener("input", render);
categorySelect.addEventListener("change", render);
sortSelect.addEventListener("change", render);

render();
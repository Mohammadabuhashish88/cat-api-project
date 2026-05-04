
const catContainer = document.getElementById("cat-container");
const breedContainer = document.getElementById("breed-container");
const detailsContainer = document.getElementById("details-container");

let allBreeds = [];


// =========================
// HOME PAGE (CAT IMAGES)
// =========================
async function loadCats() {
  try {
    const response = await fetch("https://api.thecatapi.com/v1/images/search?limit=9");
    const data = await response.json();

    catContainer.innerHTML = "";

    data.forEach(cat => {
      catContainer.innerHTML += `
        <div class="col-md-4">
          <div class="card">
            <img src="${cat.url}" class="card-img-top" style="height:250px; object-fit:cover;">
          </div>
        </div>
      `;
    });

  } catch (error) {
    catContainer.innerHTML = "<p>Failed to load cats 😿</p>";
  }
}


// =========================
// BREEDS PAGE
// =========================
async function loadBreeds() {
  try {
    const response = await fetch("https://api.thecatapi.com/v1/breeds");
    const data = await response.json();

    allBreeds = data;

    displayBreeds(allBreeds);

    const searchInput = document.getElementById("searchInput");

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        const filtered = allBreeds.filter(breed =>
          breed.name.toLowerCase().includes(e.target.value.toLowerCase())
        );

        displayBreeds(filtered);
      });
    }

  } catch (error) {
    breedContainer.innerHTML = "<p>Failed to load breeds 😿</p>";
  }
}


// =========================
// DISPLAY BREEDS (SORT + RENDER)
// =========================
function displayBreeds(breeds) {
  breedContainer.innerHTML = "";

  // SORT A-Z
  breeds.sort((a, b) => a.name.localeCompare(b.name));

  breeds.forEach(breed => {
    breedContainer.innerHTML += `
      <div class="col-md-4">
        <div class="card p-3 mb-3">
          <h5>${breed.name}</h5>
          <p><strong>Origin:</strong> ${breed.origin}</p>
          <p>${breed.description ? breed.description.slice(0, 100) + "..." : ""}</p>

          <a href="details.html?id=${breed.id}" class="btn btn-dark">
            View Details
          </a>
        </div>
      </div>
    `;
  });
}


// =========================
// DETAILS PAGE
// =========================
async function loadBreedDetails() {
  const urlParams = new URLSearchParams(window.location.search);
  const breedId = urlParams.get("id");

  if (!breedId) return;

  try {
    const response = await fetch("https://api.thecatapi.com/v1/breeds");
    const data = await response.json();

    const breed = data.find(b => b.id === breedId);

    detailsContainer.innerHTML = `
      <div class="card p-4">
        <h2>${breed.name}</h2>
        <p><strong>Origin:</strong> ${breed.origin}</p>
        <p><strong>Life Span:</strong> ${breed.life_span}</p>
        <p>${breed.description}</p>
      </div>
    `;

  } catch (error) {
    detailsContainer.innerHTML = "<p>Error loading details 😿</p>";
  }
}


// =========================
// PAGE DETECTION
// =========================
if (window.location.pathname.includes("index.html")) {
  loadCats();
}

if (window.location.pathname.includes("breeds.html")) {
  loadBreeds();
}

if (window.location.pathname.includes("details.html")) {
  loadBreedDetails();
}
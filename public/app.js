// ============================================================
// Part 1: Fetch a list of dog breeds from the Dog API
// ============================================================

/**
 * Fetches all dog breeds from the Dog API.
 * Parses the response to JSON and logs the list to the console.
 */
async function fetchBreeds() {
  try {
    const response = await fetch("https://dogapi.dog/api/v2/breeds");

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log("Dog Breeds:", data.data);
    return data.data;
  } catch (error) {
    console.error("Error fetching breeds:", error.message);
    throw error;
  }
}

// ============================================================
// Part 3: Fetch detailed information about a specific breed
// ============================================================

/**
 * Fetches details of a specific breed using its ID.
 * @param {string} breedId - The ID of the breed to fetch.
 * @returns {object} The breed detail data.
 */
async function fetchBreedDetail(breedId) {
  try {
    const response = await fetch(`https://dogapi.dog/api/v2/breeds/${breedId}`);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log("Breed Detail:", data.data);
    return data.data;
  } catch (error) {
    console.error("Error fetching breed detail:", error.message);
    throw error;
  }
}

// ============================================================
// Part 5: Fetch a single random dog fact
// ============================================================

async function fetchRandomFact() {
  try {
    const response = await fetch("https://dogapi.dog/api/v2/facts?limit=1");

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log("Dog Fact:", data.data);
    return data.data[0];
  } catch (error) {
    console.error("Error fetching dog fact:", error.message);
    throw error;
  }
}

// ============================================================
// Part 5: Fetch dog groups
// ============================================================

async function fetchDogGroups() {
  try {
    const response = await fetch("https://dogapi.dog/api/v2/groups");

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    console.log("Dog Groups:", data.data);
    return data.data;
  } catch (error) {
    console.error("Error fetching dog groups:", error.message);
    throw error;
  }
}

// ============================================================
// Display a single fact with a button to get a new one
// ============================================================

async function showNewFact() {
  const factText = document.getElementById("fact-text");
  const btn = document.getElementById("new-fact-btn");

  btn.disabled = true;
  factText.textContent = "Loading...";
  factText.classList.add("loading");

  try {
    const fact = await fetchRandomFact();
    factText.textContent = fact.attributes.body;
    factText.classList.remove("loading");
  } catch (error) {
    factText.textContent = "Failed to load fact. Try again.";
    factText.classList.remove("loading");
    factText.classList.add("error");
  }

  btn.disabled = false;
}

// ============================================================
// Dog Groups with expandable breed lists
// ============================================================

let allBreeds = [];

/**
 * Displays groups as clickable headers. Clicking a group toggles
 * a dropdown list of breeds that belong to that group.
 */
function displayGroups(groups) {
  const groupsList = document.getElementById("groups-list");
  groupsList.innerHTML = "";

  groups.forEach((group) => {
    const li = document.createElement("li");
    li.classList.add("group-item");

    // Group header button
    const header = document.createElement("button");
    header.classList.add("group-header");
    header.textContent = group.attributes.name;
    header.setAttribute("type", "button");
    header.setAttribute("aria-expanded", "false");

    // Breed sub-list (hidden by default)
    const breedSubList = document.createElement("ul");
    breedSubList.classList.add("group-breeds");

    // Filter breeds belonging to this group
    const groupBreeds = allBreeds.filter((breed) => {
      const relationships = breed.relationships;
      if (relationships && relationships.group && relationships.group.data) {
        return relationships.group.data.id === group.id;
      }
      return false;
    });

    if (groupBreeds.length === 0) {
      const emptyLi = document.createElement("li");
      emptyLi.textContent = "No breeds listed for this group";
      emptyLi.style.color = "#999";
      emptyLi.style.cursor = "default";
      breedSubList.appendChild(emptyLi);
    } else {
      groupBreeds.forEach((breed) => {
        const breedLi = document.createElement("li");
        breedLi.textContent = breed.attributes.name;
        breedLi.setAttribute("role", "button");
        breedLi.setAttribute("tabindex", "0");
        breedLi.setAttribute("aria-label", `View details for ${breed.attributes.name}`);

        breedLi.addEventListener("click", () => showBreedDetail(breed.id));
        breedLi.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            showBreedDetail(breed.id);
          }
        });

        breedSubList.appendChild(breedLi);
      });
    }

    // Toggle dropdown on click
    header.addEventListener("click", () => {
      const isOpen = breedSubList.classList.contains("open");

      // Close all other open groups
      document.querySelectorAll(".group-breeds.open").forEach((el) => {
        el.classList.remove("open");
      });
      document.querySelectorAll(".group-header.active").forEach((el) => {
        el.classList.remove("active");
        el.setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        breedSubList.classList.add("open");
        header.classList.add("active");
        header.setAttribute("aria-expanded", "true");
      }
    });

    li.appendChild(header);
    li.appendChild(breedSubList);
    groupsList.appendChild(li);
  });
}

// ============================================================
// Breed detail display
// ============================================================

async function showBreedDetail(breedId) {
  const detailDiv = document.getElementById("breed-detail");
  detailDiv.style.display = "block";
  detailDiv.innerHTML = '<p class="loading">Loading breed details...</p>';

  try {
    const breed = await fetchBreedDetail(breedId);
    const attrs = breed.attributes;

    detailDiv.innerHTML = `
      <h3>${attrs.name}</h3>
      <p><strong>Description:</strong> ${attrs.description || "No description available."}</p>
      <p><strong>Life Span:</strong> ${attrs.life ? `${attrs.life.min}\u2013${attrs.life.max} years` : "N/A"}</p>
      <p><strong>Weight:</strong> ${attrs.male_weight ? `${attrs.male_weight.min}\u2013${attrs.male_weight.max} kg (male)` : "N/A"}</p>
      <p><strong>Female Weight:</strong> ${attrs.female_weight ? `${attrs.female_weight.min}\u2013${attrs.female_weight.max} kg` : "N/A"}</p>
      <p><strong>Hypoallergenic:</strong> ${attrs.hypoallergenic ? "Yes" : "No"}</p>
    `;
  } catch (error) {
    detailDiv.innerHTML = `<p class="error">Failed to load breed details: ${error.message}</p>`;
  }
}

// ============================================================
// All Breeds list with pagination (2 columns, 10 per column)
// ============================================================

const BREEDS_PER_PAGE = 20;
let currentPage = 1;
let totalPages = 1;

function displayBreedsPage() {
  const breedsList = document.getElementById("breeds-list");
  breedsList.innerHTML = "";

  const start = (currentPage - 1) * BREEDS_PER_PAGE;
  const end = start + BREEDS_PER_PAGE;
  const pageBreeds = allBreeds.slice(start, end);

  pageBreeds.forEach((breed) => {
    const li = document.createElement("li");
    li.textContent = breed.attributes.name;
    li.setAttribute("role", "button");
    li.setAttribute("tabindex", "0");
    li.setAttribute("aria-label", `View details for ${breed.attributes.name}`);

    li.addEventListener("click", () => showBreedDetail(breed.id));
    li.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        showBreedDetail(breed.id);
      }
    });

    breedsList.appendChild(li);
  });

  updatePaginationControls();
}

function updatePaginationControls() {
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const pageInfo = document.getElementById("page-info");

  prevBtn.disabled = currentPage <= 1;
  nextBtn.disabled = currentPage >= totalPages;
  pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;
}

function goToNextPage() {
  if (currentPage < totalPages) {
    currentPage++;
    displayBreedsPage();
  }
}

function goToPrevPage() {
  if (currentPage > 1) {
    currentPage--;
    displayBreedsPage();
  }
}

// ============================================================
// Initialize the app
// ============================================================

async function init() {
  // Load initial fact and wire up button
  showNewFact();
  document.getElementById("new-fact-btn").addEventListener("click", showNewFact);

  // Wire up pagination buttons
  document.getElementById("prev-btn").addEventListener("click", goToPrevPage);
  document.getElementById("next-btn").addEventListener("click", goToNextPage);

  // Fetch all breeds first (needed by groups display)
  try {
    allBreeds = await fetchBreeds();
    totalPages = Math.ceil(allBreeds.length / BREEDS_PER_PAGE);
    currentPage = 1;
    displayBreedsPage();
  } catch (error) {
    document.getElementById("breeds-list").innerHTML =
      `<li class="error">Failed to load breeds: ${error.message}</li>`;
  }

  // Fetch and display dog groups (uses allBreeds to show breeds per group)
  try {
    const groups = await fetchDogGroups();
    displayGroups(groups);
  } catch (error) {
    document.getElementById("groups-list").innerHTML =
      `<li class="error">Failed to load groups: ${error.message}</li>`;
  }
}

// Run the app
init();

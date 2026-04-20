// =====================
// DATA STORAGE
// =====================
let services = JSON.parse(localStorage.getItem("services")) || [];

// =====================
// DOM ELEMENTS
// =====================
const results = document.getElementById("results");

// =====================
// ADD CAR
// =====================
document.getElementById("addCarBtn").addEventListener("click", () => {
  const name = document.getElementById("carName").value.trim();
  const model = document.getElementById("carModel").value.trim();

  if (!name || !model) {
    alert("Please fill all car fields");
    return;
  }

  alert(`Car Added: ${name} (${model})`);
});

// =====================
// ADD SERVICE
// =====================
document.getElementById("addServiceBtn").addEventListener("click", () => {
  const service = document.getElementById("service").value.trim();
  const date = document.getElementById("date").value;

  if (!service || !date) {
    alert("Fill all service fields");
    return;
  }

  const record = { service, date };
  services.push(record);

  localStorage.setItem("services", JSON.stringify(services));

  displayServices();
});

// =====================
// DISPLAY SERVICES
// =====================
function displayServices(list = services) {
  results.innerHTML = "";

  list.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `🛠 ${item.service} - ${item.date}`;
    results.appendChild(li);
  });
}

// =====================
// SEARCH FORM (API)
// =====================
document.getElementById("searchForm").addEventListener("submit", function(e) {
  e.preventDefault();
  searchCar();
});

// =====================
// FETCH API FUNCTION
// =====================
async function searchCar() {
  const query = document.getElementById("search").value.trim();

  if (!query) {
    alert("Enter a car model");
    return;
  }

  results.innerHTML = "Loading...";

  try {
    const response = await fetch(`https://api.api-ninjas.com/v1/cars?model=${query}`, {
      headers: {
        'X-Api-Key': 'YOUR_API_KEY_HERE'
      }
    });

    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }

    const data = await response.json();

    displayCarResults(data);

  } catch (error) {
    results.innerHTML = `<li>Error: ${error.message}</li>`;
  }
}

// =====================
// DISPLAY API RESULTS
// =====================
function displayCarResults(data) {
  results.innerHTML = "";

  if (data.length === 0) {
    results.innerHTML = "<li>No results found</li>";
    return;
  }

  data.forEach(car => {
    const li = document.createElement("li");
    li.innerHTML = `
      🚗 <strong>${car.make} ${car.model}</strong><br>
      Fuel: ${car.fuel_type} | Year: ${car.year}
    `;
    results.appendChild(li);
  });
}

// =====================
// LOAD DATA ON START
// =====================
displayServices();
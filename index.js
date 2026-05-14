/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];

const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];

const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

// === Helper Functions ===

// Random item from array
function getRandomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

// Random rate
function getRandomRate() {
  return (
    Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) +
    PRICE_RANGE.min
  );
}

// === Create Freelancer ===
function createFreelancer() {
  return {
    name: getRandomItem(NAMES),
    occupation: getRandomItem(OCCUPATIONS),
    rate: getRandomRate(),
  };
}

// === State ===
const freelancers = Array.from({ length: NUM_FREELANCERS }, createFreelancer);

// === Average Rate Function ===
function getAverageRate() {
  const total = freelancers.reduce((sum, freelancer) => {
    return sum + freelancer.rate;
  }, 0);

  return Math.floor(total / freelancers.length);
}

const averageRate = getAverageRate();

// === Components ===

// Average Rate Component
function AverageRateComponent() {
  const heading = document.createElement("h2");

  heading.textContent = `The average starting price is $${averageRate}.`;

  return heading;
}

// Single Freelancer Row
function FreelancerRowComponent(freelancer) {
  const tr = document.createElement("tr");

  // Name column
  const nameTd = document.createElement("td");
  nameTd.textContent = freelancer.name;

  // Occupation column
  const occupationTd = document.createElement("td");
  occupationTd.textContent = freelancer.occupation;

  // Rate column
  const rateTd = document.createElement("td");
  rateTd.textContent = `$${freelancer.rate}`;

  tr.append(nameTd, occupationTd, rateTd);

  return tr;
}

// Table Component
function FreelancersTableComponent() {
  const table = document.createElement("table");

  // Table Head
  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");

  const nameHead = document.createElement("th");
  nameHead.textContent = "Name";

  const occupationHead = document.createElement("th");
  occupationHead.textContent = "Occupation";

  const rateHead = document.createElement("th");
  rateHead.textContent = "Rate";

  headRow.append(nameHead, occupationHead, rateHead);
  thead.appendChild(headRow);

  // Table Body
  const tbody = document.createElement("tbody");

  freelancers.forEach((freelancer) => {
    const row = FreelancerRowComponent(freelancer);
    tbody.appendChild(row);
  });

  table.append(thead, tbody);

  return table;
}

// === Render ===
function render() {
  const app = document.querySelector("#app");

  app.innerHTML = "";

  app.append(AverageRateComponent(), FreelancersTableComponent());
}

render();

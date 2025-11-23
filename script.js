let students = [];

// Fetch JSON data
fetch("students.json")
  .then((res) => res.json())
  .then((data) => {
    students = data; // store original data
    renderTable(students); // show initial table
  });

// Function to render table
function renderTable(data) {
  const tbody = document.querySelector(".tableContainer");
  tbody.innerHTML = "";

  data.forEach((s) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${s.id}</td>
      <td><img src="${
        s.img_src
      }" alt="profile" width="40" height="40" style="vertical-align:middle; border-radius:50%; margin-right:8px;">
      ${s.first_name} ${s.last_name}</td>
      <td>${s.gender}</td>
      <td>${s.class}</td>
      <td>${s.marks}</td>
      <td>${s.passing ? "Passed" : "Failed"}</td>
      <td>${s.email}</td>
      <td>${s.city}</td>
    `;

    tbody.appendChild(tr);
  });
}

// Handle Search
let searchBtn = document.getElementById("searchBtn");
let searchInput = document.getElementById("searchInput");

searchBtn.addEventListener("click", handleSearch);

function handleSearch() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = students.filter(
    (s) =>
      s.first_name.toLowerCase().includes(query) ||
      s.last_name.toLowerCase().includes(query) ||
      s.email.toLowerCase().includes(query) ||
      s.city.toLowerCase().includes(query)
  );

  renderTable(filtered);
}

//function for AtoZ sort btn
document.getElementById("sortAtoZ").addEventListener("click", sortAtoZ);

function sortAtoZ() {
  const sorted = students.sort((a, b) => {
    let nameA = (a.first_name + " " + a.last_name).toLowerCase();
    let nameB = (b.first_name + " " + b.last_name).toLowerCase();
    return nameA.localeCompare(nameB);
  });
  renderTable(sorted);
}

//function for ZtoA sort btn
document.getElementById("sortZtoA").addEventListener("click", sortZtoA);

function sortZtoA() {
  const sorted = students.sort((a, b) => {
    let nameA = (a.first_name + " " + a.last_name).toLowerCase();
    let nameB = (b.first_name + " " + b.last_name).toLowerCase();
    return nameB.localeCompare(nameA);
  });
  renderTable(sorted);
}

//function for sorting marks
document.getElementById("sortMarks").addEventListener("click", sortMarks);

function sortMarks() {
  const sorted = students.sort((a, b) => a.marks - b.marks);
  renderTable(sorted);
}

//function for sorting class
document.getElementById("sortClass").addEventListener("click", sortClass);

function sortClass() {
  const sorted = students.sort((a, b) => a.class - b.class);
  renderTable(sorted);
}

//function for sorting passing
document.getElementById("sortPassing").addEventListener("click", sortPassing);
function sortPassing() {
  const filtered = students.filter((s) => s.passing == true);
  renderTable(filtered);
}

//function for sorting genders
document.getElementById('sortGender').addEventListener('click', sortGender);
function sortGender(){
    const males = students.filter((s) => s.gender === 'Male');
    renderTable(males);
    const Females = students.filter((s) => s.gender === 'Female');
    renderTable(Females);
}



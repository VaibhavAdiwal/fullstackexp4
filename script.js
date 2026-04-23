function show(id) {
  document.querySelectorAll(".section").forEach(sec => {
    sec.style.display = "none";
  });

  document.getElementById(id).style.display = "block";
}
let employees = JSON.parse(localStorage.getItem("emps")) || [];

function addEmployee() {
  let name = document.getElementById("empName").value;
  if (!name) return;

  employees.push({ id: Date.now(), name });
  localStorage.setItem("emps", JSON.stringify(employees));

  displayEmployees();
}

function displayEmployees() {
  let div = document.getElementById("employees");
  div.innerHTML = "";

  employees.forEach(e => {
    div.innerHTML += `<p>${e.name}</p>`;
  });
}

displayEmployees();
let cards = [];

function addCard() {
  let name = document.getElementById("cardName").value;
  if (!name) return;

  cards.push({ name });
  displayCards();
}

function displayCards() {
  let div = document.getElementById("cards");
  div.innerHTML = "";

  cards.forEach(c => {
    div.innerHTML += `<p>${c.name}</p>`;
  });
}
let seats = Array(5).fill(0);

function loadSeats() {
  let div = document.getElementById("seats");
  div.innerHTML = "";

  seats.forEach((s, i) => {
    div.innerHTML += `
      <div class="seat ${s ? 'booked' : 'free'}"
           onclick="bookSeat(${i})">
        Seat ${i}
      </div>
    `;
  });
}

function bookSeat(i) {
  if (seats[i] === 0) {
    seats[i] = 1;
  } else {
    alert("Already booked!");
  }
  loadSeats();
}

loadSeats();
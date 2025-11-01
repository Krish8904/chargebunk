// ================================
// ⚡ EV Charging Slot Booking System
// ================================

// ---------- Utility Functions ----------
function getData(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

function setData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function showMessage(msg) {
  alert(msg);
}

// ---------- AUTH SYSTEM ----------
function register(role) {
  const users = getData("users");
  const username = document.getElementById("regUser").value.trim();
  const password = document.getElementById("regPass").value.trim();

  if (!username || !password) return showMessage("Please fill all fields!");
  if (users.find(u => u.username === username))
    return showMessage("Username already exists!");

  users.push({ username, password, role });
  setData("users", users);
  showMessage("Registration successful! You can now login.");
  window.location.href = `${role}-login.html`;
}

function login(role) {
  const users = getData("users");
  const username = document.getElementById("logUser").value.trim();
  const password = document.getElementById("logPass").value.trim();

  const user = users.find(u => u.username === username && u.password === password && u.role === role);
  if (user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
    showMessage(`Welcome ${username}!`);
    if (role === "admin") window.location.href = "admin-dashboard.html";
    else window.location.href = "user-dashboard.html";
  } else showMessage("Invalid credentials or role!");
}

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "../index.html";
}

// ---------- ADMIN MODULE ----------
function createBunk() {
  let bunks = getData("bunks");
  const bunk = {
    id: Date.now(),
    name: document.getElementById("bunkName").value,
    address: document.getElementById("bunkAddress").value,
    mobile: document.getElementById("bunkMobile").value,
    lat: parseFloat(document.getElementById("bunkLat").value),
    lng: parseFloat(document.getElementById("bunkLng").value),
    slots: []
  };

  if (!bunk.name || !bunk.address || !bunk.mobile)
    return showMessage("Please fill all fields!");
  if (!bunk.lat || !bunk.lng)
    return showMessage("Please select location on map!");

  bunks.push(bunk);
  setData("bunks", bunks);
  showMessage("Bunk added successfully!");
  window.location.href = "manage-bunk.html";
}

function displayBunksAdmin() {
  const bunks = getData("bunks");
  const div = document.getElementById("adminBunkList");
  if (!div) return;
  div.innerHTML = "";

  if (bunks.length === 0) {
    div.innerHTML = "<p>No bunks added yet.</p>";
    return;
  }

  bunks.forEach(b => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${b.name}</h3>
      <p><b>Address:</b> ${b.address}</p>
      <p><b>Mobile:</b> ${b.mobile}</p>
      <p><b>Lat:</b> ${b.lat}, <b>Lng:</b> ${b.lng}</p>
      <button class="btn" onclick="manageSlots(${b.id})">Manage Slots</button>
      <button class="btn btn-danger" onclick="deleteBunk(${b.id})">Delete</button>
    `;
    div.appendChild(card);
  });
}

function deleteBunk(id) {
  let bunks = getData("bunks");
  bunks = bunks.filter(b => b.id !== id);
  setData("bunks", bunks);
  showMessage("Bunk deleted!");
  displayBunksAdmin();
}

function manageSlots(bunkId) {
  localStorage.setItem("currentBunk", bunkId);
  window.location.href = "manage-slots.html";
}

function displaySlotsAdmin() {
  const bunkId = parseInt(localStorage.getItem("currentBunk"));
  const bunks = getData("bunks");
  const bunk = bunks.find(b => b.id === bunkId);
  const div = document.getElementById("slotList");
  if (!div || !bunk) return;

  div.innerHTML = `<h3>${bunk.name} Slots</h3>`;
  bunk.slots.forEach((s, i) => {
    div.innerHTML += `
      <div class="slot-card">
        <p>Slot #${i + 1} - ${s.status}</p>
        <button class="btn btn-danger" onclick="deleteSlot(${i})">Remove</button>
      </div>
    `;
  });
}

function addSlot() {
  const bunkId = parseInt(localStorage.getItem("currentBunk"));
  const bunks = getData("bunks");
  const bunk = bunks.find(b => b.id === bunkId);
  if (!bunk) return;

  bunk.slots.push({ status: "Vacant" });
  setData("bunks", bunks);
  displaySlotsAdmin();
}

function deleteSlot(index) {
  const bunkId = parseInt(localStorage.getItem("currentBunk"));
  const bunks = getData("bunks");
  const bunk = bunks.find(b => b.id === bunkId);
  if (!bunk) return;

  bunk.slots.splice(index, 1);
  setData("bunks", bunks);
  displaySlotsAdmin();
}

// ---------- USER MODULE ----------
function displayBunksUser() {
  const bunkListDiv = document.getElementById("userBunkList");
  const bunks = JSON.parse(localStorage.getItem("bunks")) || [];
  
  if (!bunkListDiv) return;

  bunkListDiv.innerHTML = "";

  if (!bunks.length) {
    bunkListDiv.innerHTML = "<p>No EV bunks available at the moment.</p>";
    return;
  }

  bunks.forEach(bunk => {
    const vacantSlots = (bunk.slots || []).filter(s => s.status.toLowerCase() === "vacant");

    const bunkCard = document.createElement("div");
    bunkCard.className = "bunk-card";
    bunkCard.innerHTML = `
      <h3>${bunk.name || "Unnamed Bunk"}</h3>
      <p><b>Address:</b> ${bunk.address || "N/A"}</p>
      <p><b>Mobile:</b> ${bunk.mobile || "N/A"}</p>
      <p><b>Vacant Slots:</b> ${vacantSlots.length}</p>
    `;
    bunkListDiv.appendChild(bunkCard);
  });
}



function viewBunkDetails(id) {
  if (id === undefined || id === null) return alert("Invalid bunk selected!");
  localStorage.setItem("selectedBunk", id); // store ID
  window.location.href = "bunk-details.html";
}



function displayBunkDetails() {
  requireRole("user");

  const id = parseInt(localStorage.getItem("selectedBunk")); // must be a number
  const bunks = getData("bunks"); // retrieve all bunks
  const bunk = bunks.find(b => b.id === id);

  if (!bunk) return alert("Bunk not found!"); // if this pops, the ID is wrong

  // Fill bunk info
  document.getElementById("bunkName").textContent = bunk.name;
  document.getElementById("bunkAddress").textContent = bunk.address;
  document.getElementById("bunkMobile").textContent = bunk.mobile;

  // Map
  const map = L.map('map').setView([bunk.lat, bunk.lng], 14);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);
  L.marker([bunk.lat, bunk.lng]).addTo(map).bindPopup(bunk.name).openPopup();

  // Slots
  const div = document.getElementById("slotDetails");
  div.innerHTML = "";
  if (!bunk.slots || bunk.slots.length === 0) {
    div.innerHTML = "<p>No slots added yet.</p>";
    return;
  }

  bunk.slots.forEach((s, i) => {
    div.innerHTML += `
      <div class="slot-card">
        <p>Slot #${i + 1} - ${s.status}</p>
        ${s.status === "Vacant" ? `<button class="btn" onclick="bookSlot(${bunk.id}, ${i})">Book</button>` : ""}
      </div>
    `;
  });
}


function bookSlot(bunkId, slotIndex) {
  const bunks = getData("bunks");
  const bunk = bunks.find(b => b.id === bunkId);
  if (!bunk) return;

  bunk.slots[slotIndex].status = "Booked";
  setData("bunks", bunks);
  showMessage("Slot booked successfully!");
  displayBunkDetails();
}

// ---------- SEARCH FEATURE (USER) ----------
function searchBunks() {
  const term = document.getElementById("searchTerm").value.toLowerCase();
  const bunks = getData("bunks");
  const div = document.getElementById("searchResults");
  if (!div) return;

  const results = bunks.filter(b =>
    b.name.toLowerCase().includes(term) ||
    b.address.toLowerCase().includes(term)
  );

  div.innerHTML = results.length
    ? results.map(b => `<div><b>${b.name}</b> - ${b.address}</div>`).join("")
    : "<p>No matching bunks found.</p>";
}

// Display all bunks for Admin
function displayBunksAdmin() {
  requireRole("admin");
  const bunks = getData("bunks");
  const div = document.getElementById("adminBunkList");
  div.innerHTML = "";

  if (!bunks || bunks.length === 0) {
    div.innerHTML = "<p>No bunks added yet.</p>";
    return;
  }

  bunks.forEach(b => {
    const vacantCount = b.slots ? b.slots.filter(s => s.status === "Vacant").length : 0;
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div>
        <h3>${b.name}</h3>
        <p>${b.address}</p>
        <p><b>Mobile:</b> ${b.mobile}</p>
        <p><b>Vacant Slots:</b> ${vacantCount}</p>
      </div>
      <div>
        <button class="btn" onclick="manageSlots(${b.id})">Manage Slots</button>
        <button class="btn" onclick="deleteBunk(${b.id})" style="background-color:#e74c3c;">Delete</button>
      </div>
    `;
    div.appendChild(card);
  });
}

// Create a new bunk
function createBunk() {
  const name = document.getElementById("bunkNameInput").value.trim();
  const address = document.getElementById("bunkAddressInput").value.trim();
  const mobile = document.getElementById("bunkMobileInput").value.trim();
  const lat = parseFloat(document.getElementById("bunkLatInput").value.trim());
  const lng = parseFloat(document.getElementById("bunkLngInput").value.trim());

  if (!name || !address || !mobile || isNaN(lat) || isNaN(lng)) {
    return alert("Please fill all fields correctly.");
  }

  const bunks = getData("bunks");
  const newBunk = {
    id: Date.now(),
    name,
    address,
    mobile,
    lat,
    lng,
    slots: []
  };
  bunks.push(newBunk);
  setData("bunks", bunks);

  // Clear inputs
  document.getElementById("bunkNameInput").value = "";
  document.getElementById("bunkAddressInput").value = "";
  document.getElementById("bunkMobileInput").value = "";
  document.getElementById("bunkLatInput").value = "";
  document.getElementById("bunkLngInput").value = "";

  displayBunksAdmin();
}

// Delete bunk
function deleteBunk(id) {
  let bunks = getData("bunks");
  bunks = bunks.filter(b => b.id !== id);
  setData("bunks", bunks);
  displayBunksAdmin();
}

// Redirect to manage slots page
function manageSlots(bunkId) {
  if (!bunkId) return alert("Invalid bunk ID");
  localStorage.setItem("currentBunk", bunkId);
  window.location.href = "manage-slots.html";
}




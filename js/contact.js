const map = L.map("map").setView([40.73061, -73.935242], 12);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 18,
}).addTo(map);

L.circle([40.73061, -73.935242], {
  radius: 200,
  color: "red",
  fillColor: "red",
  fillOpacity: 0.4,
}).addTo(map);

document.getElementById("questionForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const comment = document.getElementById("comment").value.trim();
  const saveData = document.getElementById("saveData").checked;

  if (!name || !email || !comment) {
    alert("Будь ласка, заповніть всі поля форми!");
    return;
  }

  const data = { name, email, comment, saveData };
  console.log("Отримані дані форми:", data);

  document.getElementById("questionForm").reset();
});

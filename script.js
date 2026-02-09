// DATA
const travelPackages = [
  {
    destination: "Turkey",
    price: 1500,
    image: "https://images.unsplash.com/photo-1527838832700-5059252407fa"
  },
  {
    destination: "Dubai",
    price: 1200,
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c"
  },
  {
    destination: "Malaysia",
    price: 1800,
    image: "https://images.unsplash.com/photo-1508264165352-258859e62245"
  },
  {
    destination: "Egypt",
    price: 900,
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
  }
];

// ELEMENTS
const form = document.getElementById("bookingForm");
const message = document.getElementById("message");
const packageList = document.getElementById("packageList");

// SHOW PACKAGES
function displayPackages() {
  packageList.innerHTML = "";

  travelPackages.forEach(pkg => {
    const div = document.createElement("div");
    div.className = "package-card";

    div.innerHTML = `
      <img src="${pkg.image}" alt="${pkg.destination}">
      <h3>${pkg.destination}</h3>
      <p>$${pkg.price} per day</p>
    `;

    packageList.appendChild(div);
  });
}

displayPackages();

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const destination = document.getElementById("destination").value;
  const days = Number(document.getElementById("days").value);

 
  if (!name || !destination || days <= 0) {
    message.style.color = "red";
    message.textContent = "❌ Fadlan buuxi dhammaan xogta si sax ah";
    return;
  }

  const selectedPackage = travelPackages.find(
    pkg => pkg.destination === destination
  );

  if (!selectedPackage) {
    message.style.color = "red";
    message.textContent = "❌ Destination lama helin";
    return;
  }

  const totalCost = selectedPackage.price * days;

  message.style.color = "#ff9800";
  message.textContent =
    `✅ Soo dhawoow ${name}! Safarka ${destination} `
    + `(${days} maalmood) qiimihiisu waa $${totalCost}.`;
});
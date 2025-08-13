// Function to create a card
function createCard(name, role) {
  const card = document.createElement("div");
  card.className = "card";

  card.innerHTML = `
    <h3>${name}</h3>
    <p>${role}</p>
    <button class="remove-btn">Remove</button>
  `;

  // Remove card when "Remove" button clicked
  card.querySelector(".remove-btn").addEventListener("click", () => {
    card.remove();
  });

  return card;
}

// Handle "Add Profile" button click
document.getElementById("add-card").addEventListener("click", () => {
  const name = prompt("Enter Name:");
  const role = prompt("Enter Role:");

  if (name && role) {
    const container = document.getElementById("card-container");
    const newCard = createCard(name, role);
    container.appendChild(newCard);
  } else {
    alert("Please provide both name and role!");
  }
});

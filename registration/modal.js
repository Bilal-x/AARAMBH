// Modal utility functions
const modal = document.getElementById("customModal");
const modalMessage = document.getElementById("modalMessage");
const closeModalBtn = document.getElementById("closeModal");

// Function to show modal
export function showModal(message) {
  modalMessage.textContent = message;
  modal.style.display = "flex";
}

// Close modal event
closeModalBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// Close modal when clicking outside
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

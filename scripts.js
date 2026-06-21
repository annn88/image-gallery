const gallery = document.getElementById("gallery");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const closeBtn = document.getElementById("close");

const images = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600",
  "https://images.unsplash.com/photo-1511497584788-876760111969?w=600",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600"
];

for(let i = 0; i < images.length; i++) {
  const img = document.createElement("img");
  img.src = images[i];
  img.alt = "Gallery Image";

  img.addEventListener("click", () => {
    modal.style.display = "flex";
    modalImg.src = images[i];
  });

  gallery.appendChild(img);
}

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});
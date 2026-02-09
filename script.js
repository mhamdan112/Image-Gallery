const images = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const filterButtons = document.querySelectorAll(".filters button");

let currentIndex = 0;

/* ======================
   Lightbox
====================== */
function showImage(index) {
  currentIndex = index;
  lightboxImg.src = images[index].src;
  lightbox.style.display = "flex";
}

images.forEach((img, index) => {
  img.addEventListener("click", () => showImage(index));
});

closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
});

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
});

/* ======================
   Filters (Bonus)
====================== */
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".active").classList.remove("active");
    button.classList.add("active");

    const filter = button.getAttribute("data-filter");

    images.forEach(img => {
      if (filter === "all" || img.dataset.category === filter) {
        img.style.display = "block";
      } else {
        img.style.display = "none";
      }
    });
  });
});

// Carousel

const track = document.querySelector(".carousel-track");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

next.addEventListener("click", () => {
  track.scrollBy({
    left: 320,
    behavior: "smooth"
  });
});

prev.addEventListener("click", () => {
  track.scrollBy({
    left: -320,
    behavior: "smooth"
  });
});


// Zoom In Preview

const images = document.querySelectorAll("img");
const zoomPreview = document.getElementById("zoomPreview");

images.forEach(img => {

  img.addEventListener("click", () => {

    zoomPreview.innerHTML = `
      <img src="${img.src}">
    `;

    zoomPreview.style.display = "block";
  });

});

zoomPreview.addEventListener("click", () => {
  zoomPreview.style.display = "none";
});
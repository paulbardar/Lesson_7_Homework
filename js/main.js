const likeBtn = document.querySelector(".like-btn-js");
const likeCountEl = document.querySelector(".like-count-js");

let count = Number(likeCountEl.textContent) || 12;
let isLiked = false;

likeBtn.addEventListener("click", () => {
  isLiked = !isLiked;

  if (isLiked) {
    count += 1;
    likeBtn.textContent = "♥ Liked";
    likeBtn.setAttribute("aria-pressed", "true");
  } else {
    count -= 1;
    likeBtn.textContent = "♡ Like";
    likeBtn.setAttribute("aria-pressed", "false");
  }

  likeCountEl.textContent = count;
});


// Task 2

const mainImageEl = document.querySelector(".main-image-js");
const thumbnailsEl = document.querySelector(".thumbnails");

thumbnailsEl.addEventListener("click", (event) => {
  
  const selectedBtn = event.target.closest(".thumb-js");
  if (!selectedBtn || selectedBtn.getAttribute("aria-pressed") === "true") {
    return;
  }
  const prevActiveBtn = thumbnailsEl.querySelector('.thumb-js[aria-pressed="true"]');
  if (prevActiveBtn) {
    prevActiveBtn.setAttribute("aria-pressed", "false");
  }
  selectedBtn.setAttribute("aria-pressed", "true");

  const thumbImg = selectedBtn.querySelector("img");


  mainImageEl.classList.add("is-changing");

  setTimeout(() => {
    mainImageEl.src = thumbImg.src;
    mainImageEl.alt = thumbImg.alt;
    mainImageEl.classList.remove("is-changing");
  }, 250);
});
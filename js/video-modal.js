let videoModal = document.querySelector("#video-modal");
let videoBtns = document.querySelectorAll(".fa-youtube");
let videoInModal = document.querySelector(".video-modal-wrapper");
let btnVidClose = document.querySelector(".vid-close");

btnVidClose.addEventListener("click", () => {
  videoModal.classList.remove("show");
});

window.addEventListener("click", (e) => {
  if (e.target == videoModal) {
    videoModal.classList.remove("show");
  }
});

videoBtns.forEach((element) => {
  element.addEventListener("click", () => {
    let ytSrc = element.getAttribute("yt-src");
    videoInModal.setAttribute("src", ytSrc);
    videoModal.classList.add("show");
  });
});

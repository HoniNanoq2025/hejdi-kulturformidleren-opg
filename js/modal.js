let modal = document.querySelector("#modal");
let img = document.querySelectorAll(".img");
let imgInModal = document.querySelector("#modal-img");
let btnClose = document.querySelector(".close");

btnClose.addEventListener("click", () => {
  modal.classList.remove("show");
});

window.addEventListener("click", (e) => {
  if (e.target == modal) {
    modal.classList.remove("show");
  }
});

img.forEach((element) => {
  element.addEventListener("click", (e) => {
    let imgSrc = e.target.getAttribute("src");
    imgInModal.setAttribute("src", imgSrc);
    modal.classList.add("show");
  });
});

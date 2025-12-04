let openmodal = document.getElementById("openModal");
let closemodal = document.getElementById("close");
let modal = document.getElementById("myModal");

openmodal.addEventListener("click", function () {
  modal.style.display = "block";
});

closemodal.addEventListener("click", function () {
  modal.style.display = "none";
});
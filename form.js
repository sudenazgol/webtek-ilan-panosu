const form = document.querySelector("#basvuru");
const ileti = document.querySelector("#basvuru-ileti");

form.addEventListener("submit", function (olay) {
  olay.preventDefault();
  ileti.textContent = "Başvurunuz alındı.";
  form.reset();
});

document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("form");

  form.addEventListener("submit", function (e) {
    alert("Thanks for reaching out! I'll get back to you soon.");
    form.reset(); 
  });
});

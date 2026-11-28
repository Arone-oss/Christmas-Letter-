function openEnvelope() {
  let envelope =
  document.getElementById("envelope");
  let letter =
  document.getElementById("letter");
  let hint =
  document.getElementById("hint");
  
  envelope.classList.add("open");
  envelope.style.display = "none"
  
  letter.classList.add("show");
}

function showSurprise() {
  let surprise =
  document.getElementById("surpriseArea");
  let button =
  document.getElementById("surpriseButton");
  
  surprise.classList.add("show");
  button.style.display = "none";
}

const naslov = document.getElementById("naslov")
console.log(naslov.textContent);

const voved = document.querySelector("#voved");
console.log(voved.textContent);

const poraka = document.getElementById("poraka");
const kopceTekst = document.getElementById("kopceTekst"); 

function promeniTekst() {
  poraka.textContent = "Ovoj tekst go zameni js";
}
kopceTekst.addEventListener("click", promeniTekst);
const kopceTest = document.getElementById("kopceTest");
function vratiTekst() {
  poraka.textContent = "ovaj tekst e napishan vo HTML."
}
kopceTest.addEventListener("click", vratiTekst);

const tekstStil = document.getElementById("tekstStil");
const kopceStil = document.getElementById("kopceStil");

kopceStil.addEventListener("click", () => {
  tekstStil.style.color = "#325325";
  tekstStil.style.fontSize = "22px";
});

const beleska = document.getElementById("beleska");
const kopceIstakni = document.getElementById("kopceIstakni");
console.log(kopceIstakni.textContent);
const kopceTrgni = document.getElementById("kopceTrgni");
console.log(kopceTrgni.textContent);

kopceIstakni.addEventListener("click", () => {
  beleska.classList.add("istaknato");
});

kopceTrgni.addEventListener("click", () => {
  beleska.classList.remove("istaknato");
});

const ime = document.getElementById("ime");
const pozdrav = document.getElementById("pozdrav");
const kopcePozdrav = document.getElementById("kopcePozdrav");

kopcePozdrav.addEventListener("click", () => {
  const vnesenoIme = ime.value.trim();
  if(vnesenoIme === "") {
    pozdrav.textContent = "Prvo vnesi ime";
  } else {
    pozdrav.textContent = `Zdravo, ${vnesenoIme}`;
  }
});

const brojac = document.getElementById("brojac");
const kopceZgolemi = document.getElementById("kopceZgolemi");
const kopceReset = document.getElementById("kopceReset");

let broj = 0;

kopceZgolemi.addEventListener("click", () => {
  broj++;
  brojac.textContent = broj;
});

kopceReset.addEventListener("click", () => {
  broj = 0;
  brojac.textContent = broj;
});

/*const detail = document.getElementById("detail");
const kopceDetail = document.getElementById("kopceDetail");

kopceDetail.addEventListener("click", () => {
  detail.hidden = !detail.hidden;

  if (detail.hidden) {
    kopceDetail.textContent = "Prikazi objasnuvanje";
  } else {
    kopceDetail.textContent = "skrij objasnuvanje";
  }
  console.log(detail.hidden);
  kopceDetail.setAttribute("aria-expanded", String(!detail.hidden));
});*/
const detail = document.getElementById("detail");
const kopceDetail = document.getElementById("kopceDetail");
kopceDetail.addEventListener("click", () => {
  const Hidden = detail.classList.contains("hide");
  if (Hidden) {
    detail.classList.remove("hide");
    detail.classList.add("show");
    kopceDetail.textContent = "skrij objasnuvanje";
    kopceDetail.setAttribute("aria-expanded", "true");
  } else {
    detail.classList.remove("show");
    detail.classList.add("hide");
    kopceDetail.textContent = "Prikazi objasnuvanje";
    kopceDetail.setAttribute("aria-expanded", "false");
  }
});
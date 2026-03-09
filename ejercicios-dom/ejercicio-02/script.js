//2.1
const divVacio = document.createElement("div");
document.body.appendChild(divVacio);

//2.2
const divConP = document.createElement("div");
const pDentro = document.createElement("p");
divConP.appendChild(pDentro);
document.body.appendChild(divConP);

//2.3
const divLoop = document.createElement("div");
for (let i = 0; i < 6; i++) {
  const p = document.createElement("p");
  divLoop.appendChild(p);
}
document.body.appendChild(divLoop);

//2.4
const pDinamico = document.createElement("p");
pDinamico.textContent = "Soy dinámico!";
document.body.appendChild(pDinamico);

//2.5
document.querySelector(".fn-insert-here").textContent = "Wubba Lubba dub dub";

//2.6
const apps = ["Facebook", "Netflix", "Instagram", "Snapchat", "Twitter"];
const ul = document.createElement("ul");
apps.forEach((app) => {
  const li = document.createElement("li");
  li.textContent = app;
  ul.appendChild(li);
});
document.body.appendChild(ul);

//2.7
document.querySelectorAll(".fn-remove-me").forEach((el) => el.remove());

//2.8
const divs = document.querySelectorAll("div");
const pMedio = document.createElement("p");
pMedio.textContent = "Voy en medio!";
divs[0].after(pMedio);

//2.9
document.querySelectorAll(".fn-insert-here").forEach((div) => {
  const pDiv = document.createElement("p");
  pDiv.textContent = "Voy dentro!";
  div.appendChild(pDiv);
});

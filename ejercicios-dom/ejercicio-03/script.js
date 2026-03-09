//3.1
const countries = ["Japón", "Nicaragua", "Suiza", "Australia", "Venezuela"];
const ul = document.createElement("ul");
countries.forEach((country) => {
  const li = document.createElement("li");
  li.textContent = country;
  ul.appendChild(li);
});
document.body.appendChild(ul);

//3.2
document.querySelector(".fn-remove-me").remove();

//3.3
const cars = ["Mazda 6", "Ford fiesta", "Audi A4", "Toyota corola"];
const divPrint = document.querySelector('[data-function="printHere"]');
const ulCars = document.createElement("ul");
cars.forEach((car) => {
  const li = document.createElement("li");
  li.textContent = car;
  ulCars.appendChild(li);
});

divPrint.appendChild(ulCars);

//3.4
const countries2 = [
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=1" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=2" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=3" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=4" },
  { title: "Random title", imgUrl: "https://picsum.photos/300/200?random=5" },
];

const container = document.createElement("div");
document.body.appendChild(container);
countries2.forEach((item) => {
  const div = document.createElement("div");

  const h4 = document.createElement("h4");
  h4.textContent = item.title;

  const img = document.createElement("img");
  img.src = item.imgUrl;

  div.appendChild(h4);
  div.appendChild(img);

  container.appendChild(div);
});

//3.5
const btnremoveLast = document.createElement("button");
btnremoveLast.textContent = "Eliminar último";

btnremoveLast.addEventListener("click", () => {
  container.lastElementChild?.remove();
});
document.body.appendChild(btnremoveLast);

//3.6
countries2.forEach((item) => {
  const div = document.createElement("div");
  const h4 = document.createElement("h4");
  h4.textContent = item.title;

  const img = document.createElement("img");
  img.src = item.imgUrl;

  const btnDelete = document.createElement("button");
  btnDelete.textContent = "Eliminar este elemento";

  btnDelete.addEventListener("click", () => {
    div.remove();
  });

  div.appendChild(h4);
  div.appendChild(img);
  div.appendChild(btnDelete);

  container.appendChild(div);
});

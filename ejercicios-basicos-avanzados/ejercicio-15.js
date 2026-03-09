const products = [
  "Camiseta de Metallica",
  "Pantalón vaquero",
  "Gorra de beisbol",
  "Camiseta de Basket",
  "Cinturón de Orión",
  "AC/DC Camiseta",
];

const camisetas = products.filter((product) =>
  product.toLowerCase().includes("camiseta")
);
console.log(camisetas);

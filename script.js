const inventory = [
  { sku: "A1", name: "pen", stock: 40, restock: 10 },
  { sku: "B2", name: "notebook", stock: 5, restock: 10 },
  { sku: "C3", name: "eraser", stock: 0, restock: 20 },
  { sku: "D4", name: "ruler", stock: 25, restock: 10 },
];

function status(stock, restock) {
  if (stock === 0) {
    return "OUT";
  } else {
    return stock <= restock ? "LOW" : "OK";
  }
}

const format = ({ name, stock, restock }) =>
  `${name.toUpperCase()}: ${stock} in stock — ${status(stock, restock)}`;

const productList = inventory.map(format);

for (const product of productList) {
  console.log(product);
}

const restockItems = inventory
  .filter((item) => item.stock <= item.restock)
  .map((item) => item.name);

console.log(`Items to restock: ${restockItems.join(", ")}`);

const totalUnits = inventory.reduce((total, item) => total + item.stock, 0);
console.log(`Total units: ${totalUnits}`);

const outOfStock = inventory.find((item) => item.stock === 0);
console.log(`First out of stock: ${outOfStock?.name ?? "none"}`);

const everythingInStock = inventory.every((item) => item.stock > 0);
console.log(`Everything in stock: ${everythingInStock}`);

const lowestStock = Math.min(...inventory.map((item) => item.stock));
console.log(`Lowest stock level: ${lowestStock}`);

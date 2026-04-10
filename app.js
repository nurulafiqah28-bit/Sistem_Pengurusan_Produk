const tableBody = document.querySelector("#productTable tbody");
const form = document.getElementById("productForm");

// Fetch API (ambil 10 produk)
fetch("https://dummyjson.com/products?limit=10")
  .then(res => res.json())
  .then(data => {
    data.products.forEach(product => {
      addRow(product.title, product.category, product.price);
    });
  });

// Tambah baris ke jadual
function addRow(name, category, price) {
  const row = document.createElement("tr");

  row.innerHTML = `
    <td class="product-name">${name}</td>
    <td>${category}</td>
    <td>${price}</td>
    <td><button class="deleteBtn">Hapus</button></td>
  `;

  // Delete function
  row.querySelector(".deleteBtn").addEventListener("click", () => {
    row.remove();
  });

  tableBody.appendChild(row);
}

// Submit borang
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const category = document.getElementById("category").value;
  const price = document.getElementById("price").value;

  addRow(name, category, price);

  console.log("Produk ditambah:", { name, category, price });

  form.reset();
});
let sales = [];
let salesInventory = [];

function initSalesPage() {
  requireLogin();
  // load inventory
  const storedInv = localStorage.getItem("inventory");
  salesInventory = storedInv ? JSON.parse(storedInv) : getMockInventory();
  localStorage.setItem("inventory", JSON.stringify(salesInventory));

  loadSales();
  populateItemDropdown();
  renderSalesTable();
  renderLowStockAlerts("alerts");
}

function loadSales() {
  const stored = localStorage.getItem("sales");
  if (stored) {
    sales = JSON.parse(stored);
  } else {
    sales = [];
  }
}

function saveSales() {
  localStorage.setItem("sales", JSON.stringify(sales));
}

function populateItemDropdown() {
  const select = document.getElementById("saleItem");
  select.innerHTML = "";
  salesInventory.forEach(item => {
    const opt = document.createElement("option");
    opt.value = item.id;
    opt.textContent = `${item.name} (Rs.${item.price})`;
    select.appendChild(opt);
  });
}

function recordSale(event) {
  event.preventDefault();
  const itemId = parseInt(document.getElementById("saleItem").value);
  const qty = parseInt(document.getElementById("saleQty").value) || 1;
  const date = document.getElementById("saleDate").value || new Date().toISOString().slice(0,10);

  const item = salesInventory.find(i => i.id === itemId);
  if (!item) return;

  if (qty > item.qty) {
    alert("Not enough stock.");
    return;
  }

  const amount = qty * item.price;
  const newId = sales.length ? Math.max(...sales.map(s => s.id)) + 1 : 1;

  sales.push({
    id: newId,
    date,
    itemId,
    itemName: item.name,
    qty,
    amount
  });

  // update inventory stock
  item.qty -= qty;
  localStorage.setItem("inventory", JSON.stringify(salesInventory));

  saveSales();
  renderSalesTable();
  renderLowStockAlerts("alerts");
}

function renderSalesTable() {
  const tbody = document.querySelector("#salesTable tbody");
  tbody.innerHTML = "";
  sales.forEach(s => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${s.id}</td>
      <td>${s.date}</td>
      <td>${s.itemName}</td>
      <td>${s.qty}</td>
      <td>${s.amount}</td>
    `;
    tbody.appendChild(tr);
  });
}

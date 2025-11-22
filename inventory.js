let inventoryData = [];

function loadInventory() {
  const stored = localStorage.getItem("inventory");
  if (stored) {
    inventoryData = JSON.parse(stored);
  } else {
    inventoryData = getMockInventory();
    localStorage.setItem("inventory", JSON.stringify(inventoryData));
  }
}

function saveInventoryToStorage() {
  localStorage.setItem("inventory", JSON.stringify(inventoryData));
}

function initInventoryPage() {
  requireLogin();
  loadInventory();
  renderLowStockAlerts("alerts");
  renderInventoryTable();
}

function renderInventoryTable() {
  const tbody = document.querySelector("#inventoryTable tbody");
  const role = getUserRole();
  tbody.innerHTML = "";

  inventoryData.forEach(item => {
    const tr = document.createElement("tr");
    const statusBadge = item.qty < item.minQty
      ? `<span class="badge badge-low">Low</span>`
      : `<span class="badge badge-ok">OK</span>`;

    tr.innerHTML = `
      <td>${item.id}</td>
      <td>${item.name}</td>
      <td>${item.category}</td>
      <td>${item.size}</td>
      <td>${item.color}</td>
      <td>${item.price}</td>
      <td>${item.qty}</td>
      <td>${item.minQty}</td>
      <td>${statusBadge}</td>
      <td>
        ${role === "admin"
          ? `<button onclick="editItem(${item.id})">Edit</button>
             <button onclick="deleteItem(${item.id})">Delete</button>`
          : `-`}
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function saveItem(event) {
  event.preventDefault();
  const id = document.getElementById("itemId").value;
  const name = document.getElementById("itemName").value.trim();
  const category = document.getElementById("itemCategory").value;
  const size = document.getElementById("itemSize").value;
  const color = document.getElementById("itemColor").value;
  const price = parseFloat(document.getElementById("itemPrice").value) || 0;
  const qty = parseInt(document.getElementById("itemQty").value) || 0;
  const minQty = parseInt(document.getElementById("itemMinQty").value) || 0;

  if (!name) return;

  if (id) {
    const idx = inventoryData.findIndex(i => i.id == id);
    if (idx > -1) {
      inventoryData[idx] = { id: Number(id), name, category, size, color, price, qty, minQty };
    }
  } else {
    const newId = inventoryData.length ? Math.max(...inventoryData.map(i => i.id)) + 1 : 1;
    inventoryData.push({ id: newId, name, category, size, color, price, qty, minQty });
  }

  saveInventoryToStorage();
  clearForm();
  renderInventoryTable();
  renderLowStockAlerts("alerts");
}

function clearForm() {
  document.getElementById("itemId").value = "";
  document.getElementById("itemName").value = "";
  document.getElementById("itemSize").value = "";
  document.getElementById("itemColor").value = "";
  document.getElementById("itemPrice").value = "";
  document.getElementById("itemQty").value = "";
  document.getElementById("itemMinQty").value = "";
}

function editItem(id) {
  const item = inventoryData.find(i => i.id === id);
  if (!item) return;
  document.getElementById("itemId").value = item.id;
  document.getElementById("itemName").value = item.name;
  document.getElementById("itemCategory").value = item.category;
  document.getElementById("itemSize").value = item.size;
  document.getElementById("itemColor").value = item.color;
  document.getElementById("itemPrice").value = item.price;
  document.getElementById("itemQty").value = item.qty;
  document.getElementById("itemMinQty").value = item.minQty;
}

function deleteItem(id) {
  if (!confirm("Delete this item?")) return;
  inventoryData = inventoryData.filter(i => i.id !== id);
  saveInventoryToStorage();
  renderInventoryTable();
  renderLowStockAlerts("alerts");
}

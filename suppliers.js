let suppliers = [];

function loadSuppliers() {
  const stored = localStorage.getItem("suppliers");
  if (stored) {
    suppliers = JSON.parse(stored);
  } else {
    suppliers = [
      { id: 1, name: "ABC Garments", phone: "0711234567", email: "abc@garments.com", address: "Colombo" },
      { id: 2, name: "Fashion World Suppliers", phone: "0779876543", email: "info@fw.com", address: "Galle" }
    ];
    localStorage.setItem("suppliers", JSON.stringify(suppliers));
  }
}

function saveSuppliersToStorage() {
  localStorage.setItem("suppliers", JSON.stringify(suppliers));
}

function initSuppliersPage() {
  requireLogin();
  loadSuppliers();
  renderSuppliers();
}

function renderSuppliers() {
  const tbody = document.querySelector("#supplierTable tbody");
  const role = getUserRole();
  tbody.innerHTML = "";

  suppliers.forEach(s => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${s.id}</td>
      <td>${s.name}</td>
      <td>${s.phone}</td>
      <td>${s.email}</td>
      <td>${s.address}</td>
      <td>
        ${role === "admin"
          ? `<button onclick="editSupplier(${s.id})">Edit</button>
             <button onclick="deleteSupplier(${s.id})">Delete</button>`
          : `-`}
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function saveSupplier(event) {
  event.preventDefault();
  const id = document.getElementById("supplierId").value;
  const name = document.getElementById("supplierName").value.trim();
  const phone = document.getElementById("supplierPhone").value.trim();
  const email = document.getElementById("supplierEmail").value.trim();
  const address = document.getElementById("supplierAddress").value.trim();
  if (!name) return;

  if (id) {
    const idx = suppliers.findIndex(s => s.id == id);
    if (idx > -1) {
      suppliers[idx] = { id: Number(id), name, phone, email, address };
    }
  } else {
    const newId = suppliers.length ? Math.max(...suppliers.map(s => s.id)) + 1 : 1;
    suppliers.push({ id: newId, name, phone, email, address });
  }

  saveSuppliersToStorage();
  clearSupplierForm();
  renderSuppliers();
}

function clearSupplierForm() {
  document.getElementById("supplierId").value = "";
  document.getElementById("supplierName").value = "";
  document.getElementById("supplierPhone").value = "";
  document.getElementById("supplierEmail").value = "";
  document.getElementById("supplierAddress").value = "";
}

function editSupplier(id) {
  const s = suppliers.find(x => x.id === id);
  if (!s) return;
  document.getElementById("supplierId").value = s.id;
  document.getElementById("supplierName").value = s.name;
  document.getElementById("supplierPhone").value = s.phone;
  document.getElementById("supplierEmail").value = s.email;
  document.getElementById("supplierAddress").value = s.address;
}

function deleteSupplier(id) {
  if (!confirm("Delete this supplier?")) return;
  suppliers = suppliers.filter(s => s.id !== id);
  saveSuppliersToStorage();
  renderSuppliers();
}

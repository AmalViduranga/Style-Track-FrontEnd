// Common helpers used by all pages
function getUserRole() {
  return localStorage.getItem("userRole");
}

function requireLogin() {
  const role = getUserRole();
  if (!role) {
    window.location.href = "index.html";
  }
}

function logout() {
  localStorage.removeItem("userRole");
  window.location.href = "index.html";
}

// Simple mock low-stock checker used on multiple pages
function getMockInventory() {
  // id, name, category, size, color, price, qty, minQty
  return [
    { id: 1, name: "Men Shirt", category: "Men", size: "M", color: "Blue", price: 3500, qty: 3, minQty: 5 },
    { id: 2, name: "Ladies Dress", category: "Women", size: "L", color: "Red", price: 5200, qty: 12, minQty: 5 },
    { id: 3, name: "Kids T-Shirt", category: "Kids", size: "S", color: "Green", price: 2200, qty: 1, minQty: 3 }
  ];
}

function renderLowStockAlerts(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const items = getMockInventory();
  container.innerHTML = "";
  items.forEach(item => {
    if (item.qty < item.minQty) {
      const div = document.createElement("div");
      div.className = "alert";
      div.textContent = `Low stock: ${item.name} (Qty: ${item.qty}, Min: ${item.minQty})`;
      container.appendChild(div);
    }
  });
}

function initReportsPage() {
  requireLogin();
  const invStored = localStorage.getItem("inventory");
  const salesStored = localStorage.getItem("sales");

  const inventory = invStored ? JSON.parse(invStored) : getMockInventory();
  const sales = salesStored ? JSON.parse(salesStored) : [];

  // Simple totals
  const totalItems = inventory.length;
  const totalQty = inventory.reduce((sum, i) => sum + (i.qty || 0), 0);
  const totalSales = sales.reduce((sum, s) => sum + (s.amount || 0), 0);

  document.getElementById("reportTotalItems").textContent = totalItems;
  document.getElementById("reportTotalQty").textContent = totalQty;
  document.getElementById("reportTotalSales").textContent = totalSales;

  const tbody = document.querySelector("#reportSalesTable tbody");
  tbody.innerHTML = "";
  sales.slice(-10).forEach(s => {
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

function renderTables() {
  const container = document.getElementById('tableGrid');
  if (!container) return;
  container.innerHTML = '';

  for (let i = 1; i <= 15; i++) {
    const tableBox = document.createElement('div');
    tableBox.className = `table-box ${selectedTable === i ? 'selected' : ''}`;
    tableBox.onclick = () => selectTable(i);
    tableBox.innerHTML = `
      <i class="fa-solid fa-chair"></i>
      <h4>Table #${i}</h4>
      <small>${selectedTable === i ? 'Selected' : 'Available'}</small>
    `;
    container.appendChild(tableBox);
  }
}

function selectTable(tableNum) {
  selectedTable = tableNum;
  renderTables();

  const cartTableText = document.getElementById('cartSelectedTableText');
  const summaryTableName = document.getElementById('summaryTableName');
  if (cartTableText) cartTableText.innerText = `Table #${tableNum}`;
  if (summaryTableName) summaryTableName.innerText = `Table #${tableNum}`;
}
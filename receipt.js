function populateReceiptAndSuccess(itemIds, subtotal, gst, grandTotal, finalPayMode, txnId, dateTime) {
  document.getElementById('successDetailsBox').innerHTML = `
    <p><strong>Customer:</strong> ${currentUser.name} (${currentUser.phone})</p>
    <p><strong>Table Assigned:</strong> Table #${selectedTable}</p>
    <p><strong>Payment Mode:</strong> ${finalPayMode}</p>
    <p><strong>Transaction ID:</strong> ${txnId}</p>
    <p><strong>Total Amount Paid:</strong> ₹${grandTotal.toFixed(2)}</p>
  `;

  document.getElementById('rCustName').innerText = currentUser.name;
  document.getElementById('rCustPhone').innerText = currentUser.phone;
  document.getElementById('rTableNum').innerText = `Table #${selectedTable}`;
  document.getElementById('rPayMode').innerText = finalPayMode;
  document.getElementById('rTxnId').innerText = txnId;
  document.getElementById('rDateTime').innerText = dateTime;

  const receiptBody = document.getElementById('receiptItemsBody');
  receiptBody.innerHTML = '';
  itemIds.forEach(id => {
    const item = menuItems.find(m => m.id == id);
    if (!item) return;
    const qty = cart[id];
    const total = item.price * qty;

    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${item.name}</td><td>${qty}</td><td>₹${item.price}</td><td>₹${total}</td>`;
    receiptBody.appendChild(tr);
  });

  document.getElementById('rSubtotal').innerText = `₹${subtotal.toFixed(2)}`;
  document.getElementById('rGst').innerText = `₹${gst.toFixed(2)}`;
  document.getElementById('rGrandTotal').innerText = `₹${grandTotal.toFixed(2)}`;
}

function renderOrderHistory() {
  const container = document.getElementById('orderHistoryList');
  if (!container) return;

  const orders = typeof getSavedOrders === 'function' ? getSavedOrders() : [];
  if (orders.length === 0) {
    container.innerHTML = `<p style="color: var(--text-muted); font-size: 0.9rem;">No past orders saved yet.</p>`;
    return;
  }

  container.innerHTML = orders
    .map(ord => `
      <div style="background: #1c1815; border: 1px solid #332c26; border-radius: 8px; padding: 12px; margin-bottom: 10px;">
        <div style="display: flex; justify-content: space-between; font-weight: 700; color: #d4af37;">
          <span>${ord.txnId} • ${ord.table}</span>
          <span>₹${ord.grandTotal.toFixed(2)}</span>
        </div>
        <div style="font-size: 0.85rem; color: #a19b95; margin-top: 4px;">
          ${ord.customerName} (${ord.customerPhone}) • ${ord.payMode} • ${ord.dateTime}
        </div>
      </div>
    `)
    .join('');
}

function triggerReceiptPrint() {
  window.print();
}
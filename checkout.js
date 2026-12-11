function toggleUpiSubOptions(show) {
  document.getElementById('upiAppsSection').classList.toggle('hidden', !show);
}

function renderCartCheckout() {
  const container = document.getElementById('cartItemsList');
  if (!container) return;
  container.innerHTML = '';

  const cartTableText = document.getElementById('cartSelectedTableText');
  const summaryTableName = document.getElementById('summaryTableName');
  if (cartTableText) cartTableText.innerText = `Table #${selectedTable}`;
  if (summaryTableName) summaryTableName.innerText = `Table #${selectedTable}`;

  const itemIds = Object.keys(cart);
  if (itemIds.length === 0) {
    container.innerHTML = `<p class="text-center" style="padding: 20px; color: var(--text-muted);">Your cart is empty. Please add items from the menu!</p>`;
    document.getElementById('summarySubtotal').innerText = '₹0';
    document.getElementById('summaryGst').innerText = '₹0';
    document.getElementById('summaryGrandTotal').innerText = '₹0';
    return;
  }

  let subtotal = 0;
  itemIds.forEach(id => {
    const item = menuItems.find(m => m.id == id);
    if (!item) return;
    const qty = cart[id];
    const total = item.price * qty;
    subtotal += total;

    const row = document.createElement('div');
    row.className = 'cart-item-row flex';
    row.innerHTML = `
      <div>
        <strong>${item.name}</strong>
        <div style="font-size: 0.8rem; color: var(--text-muted)">₹${item.price} x ${qty}</div>
      </div>
      <div class="flex" style="align-items: center; gap: 12px;">
        <span class="price">₹${total}</span>
        <div class="qty-controller flex">
          <button type="button" class="qty-btn" onclick="updateQtyCheckout(${item.id}, -1)">-</button>
          <span>${qty}</span>
          <button type="button" class="qty-btn" onclick="updateQtyCheckout(${item.id}, 1)">+</button>
        </div>
      </div>
    `;
    container.appendChild(row);
  });

  const gst = subtotal * 0.05;
  const grandTotal = subtotal + gst;

  document.getElementById('summarySubtotal').innerText = `₹${subtotal.toFixed(2)}`;
  document.getElementById('summaryGst').innerText = `₹${gst.toFixed(2)}`;
  document.getElementById('summaryGrandTotal').innerText = `₹${grandTotal.toFixed(2)}`;
}

function updateQtyCheckout(id, delta) {
  updateQty(id, delta);
  renderCartCheckout();
}

function processOrderPayment() {
  const itemIds = Object.keys(cart);
  if (itemIds.length === 0) {
    alert("Cart is empty! Add items before placing an order.");
    return;
  }

  const payMode = document.querySelector('input[name="payMethod"]:checked').value;
  let finalPayMode = payMode;
  if (payMode === 'UPI') {
    const upiApp = document.querySelector('input[name="upiApp"]:checked').value;
    finalPayMode = `UPI (${upiApp})`;
  }

  let subtotal = 0;
  itemIds.forEach(id => {
    const item = menuItems.find(m => m.id == id);
    if (item) subtotal += item.price * cart[id];
  });
  const gst = subtotal * 0.05;
  const grandTotal = subtotal + gst;
  const txnId = 'TXN' + Math.floor(100000 + Math.random() * 900000);
  const dateTime = new Date().toLocaleString();

  const orderItemsList = itemIds.map(id => {
    const item = menuItems.find(m => m.id == id);
    const qty = cart[id];
    return { name: item.name, qty, price: item.price, total: item.price * qty };
  });

  if (typeof saveOrderToHistory === 'function') {
    saveOrderToHistory({
      txnId,
      dateTime,
      customerName: currentUser ? currentUser.name : 'Guest',
      customerPhone: currentUser ? currentUser.phone : '-',
      table: `Table #${selectedTable}`,
      payMode: finalPayMode,
      subtotal: Number(subtotal.toFixed(2)),
      gst: Number(gst.toFixed(2)),
      grandTotal: Number(grandTotal.toFixed(2)),
      items: orderItemsList
    });
  }

  if (typeof populateReceiptAndSuccess === 'function') {
    populateReceiptAndSuccess(itemIds, subtotal, gst, grandTotal, finalPayMode, txnId, dateTime);
  }
  if (typeof renderOrderHistory === 'function') renderOrderHistory();
  if (typeof navigateTo === 'function') navigateTo('success');
}

function resetOrderAndGoHome() {
  cart = {};
  updateCartBadge();
  if (typeof navigateTo === 'function') navigateTo('home');
}
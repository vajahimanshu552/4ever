function renderMenu(categoryFilter = activeCategory) {
  activeCategory = categoryFilter;
  const container = document.getElementById('menuGrid');
  if (!container) return;
  container.innerHTML = '';

  const filtered = menuItems.filter(item => {
    const matchesCategory =
      categoryFilter === 'all' ||
      item.category.toLowerCase() === categoryFilter.toLowerCase();
    const matchesSearch =
      typeof matchesSearchQuery === 'function' ? matchesSearchQuery(item) : true;
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<p style="color: var(--text-muted); grid-column: 1 / -1;">No matching menu items found.</p>`;
    return;
  }

  filtered.forEach(item => {
    const qty = cart[item.id] || 0;
    const imgSrc = item.image || getDefaultCategoryImage(item.category);
    const deleteBtnHtml =
      currentRole === 'staff'
        ? `<button type="button" class="btn-outline-sm" style="margin-top: 10px; color: #ff7675; border-color: #ff7675;" onclick="deleteMenuItem(${item.id})"><i class="fa-solid fa-trash"></i> Delete Item</button>`
        : '';

    const card = document.createElement('div');
    card.className = 'menu-item-card';
    card.innerHTML = `
      <div>
        <div class="item-img-wrap">
          <img src="${imgSrc}" alt="${item.name}" class="item-img" onerror="this.onerror=null; this.src='images/masala-chai.jpg';">
        </div>
        <span class="item-category">${item.category}</span>
        <h3 class="item-title">${item.name}</h3>
        <p class="item-desc">${item.desc}</p>
      </div>
      <div>
        <div class="item-price-bar flex">
          <span class="price">₹${item.price}</span>
          <div class="qty-controller flex">
            <button type="button" class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
            <span>${qty}</span>
            <button type="button" class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
          </div>
        </div>
        ${deleteBtnHtml}
      </div>
    `;
    container.appendChild(card);
  });
}

function deleteMenuItem(itemId) {
  if (currentRole !== 'staff') return;
  const target = menuItems.find(i => i.id === itemId);
  if (!target) return;

  if (confirm(`Delete "${target.name}" from menu?`)) {
    menuItems = menuItems.filter(i => i.id !== itemId);
    delete cart[itemId];
    updateCartBadge();
    renderMenu(activeCategory);
  }
}

function filterCategory(cat, btnElement) {
  document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  if (btnElement) btnElement.classList.add('active');
  renderMenu(cat);
}

function updateQty(itemId, delta) {
  cart[itemId] = (cart[itemId] || 0) + delta;
  if (cart[itemId] <= 0) delete cart[itemId];
  updateCartBadge();
  renderMenu(activeCategory);
}

function updateCartBadge() {
  const totalCount = Object.values(cart).reduce((a, b) => a + b, 0);
  document.getElementById('cartBadge').innerText = totalCount;
}

function handleAddNewItem(e) {
  e.preventDefault();
  const name = document.getElementById('newItemName').value.trim();
  const category = document.getElementById('newItemCategory').value;
  const price = parseFloat(document.getElementById('newItemPrice').value);
  const desc = document.getElementById('newItemDesc').value.trim();
  const rawImg = document.getElementById('newItemImage')?.value.trim() || '';

  const imagePath = rawImg
    ? (rawImg.startsWith('images/') ? rawImg : `images/${rawImg}`)
    : getDefaultCategoryImage(category);

  const nextId = menuItems.length > 0 ? Math.max(...menuItems.map(i => i.id)) + 1 : 1;
  menuItems.push({ id: nextId, name, category, price, image: imagePath, desc });

  alert(`Successfully added "${name}" to the cafe menu!`);
  e.target.reset();
  if (typeof navigateTo === 'function') navigateTo('menu');
  renderMenu('all');
}
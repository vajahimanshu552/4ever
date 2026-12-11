function navigateTo(pageId) {
  if (pageId === 'admin' && currentRole !== 'staff') {
    alert("Only Staff can open Add Item!");
    pageId = 'menu';
  }

  document.querySelectorAll('.page-section').forEach(p => p.classList.remove('active'));
  const targetPage = document.getElementById('page' + pageId.charAt(0).toUpperCase() + pageId.slice(1));
  if (targetPage) targetPage.classList.add('active');

  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('data-page') === pageId);
  });

  if (pageId === 'menu' && typeof renderMenu === 'function') renderMenu(activeCategory);
  if (pageId === 'tables' && typeof renderTables === 'function') renderTables();
  if (pageId === 'checkout' && typeof renderCartCheckout === 'function') renderCartCheckout();
  if (pageId === 'success' && typeof renderOrderHistory === 'function') renderOrderHistory();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}
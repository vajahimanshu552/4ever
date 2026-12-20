document.addEventListener('DOMContentLoaded', () => {
  switchRole('customer');
  if (typeof renderMenu === 'function') renderMenu('all');
  if (typeof renderTables === 'function') renderTables();
  if (typeof updateCartBadge === 'function') updateCartBadge();
  if (typeof renderOrderHistory === 'function') renderOrderHistory();
});
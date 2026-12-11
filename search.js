let searchQuery = '';

function handleMenuSearch(query) {
  searchQuery = query.trim().toLowerCase();
  if (typeof renderMenu === 'function') renderMenu(activeCategory);
}

function matchesSearchQuery(item) {
  if (!searchQuery) return true;
  return (
    item.name.toLowerCase().includes(searchQuery) ||
    item.category.toLowerCase().includes(searchQuery) ||
    item.desc.toLowerCase().includes(searchQuery)
  );
}
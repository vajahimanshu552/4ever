function switchRole(role) {
  currentRole = role;
  const isStaff = role === 'staff';

  document.getElementById('roleCustBtn').classList.toggle('active', !isStaff);
  document.getElementById('roleStaffBtn').classList.toggle('active', isStaff);
  document.getElementById('staffPassGroup').classList.toggle('hidden', !isStaff);

  const roleTitle = document.getElementById('loginRoleTitle');
  const submitBtn = document.getElementById('loginSubmitBtn');

  if (isStaff) {
    roleTitle.innerHTML = '<i class="fa-solid fa-user-shield"></i> Staff Login Details';
    submitBtn.innerHTML = 'Staff Login & Enter Cafe <i class="fa-solid fa-arrow-right"></i>';
  } else {
    roleTitle.innerHTML = '<i class="fa-solid fa-user"></i> Customer Login Details';
    submitBtn.innerHTML = 'Customer Login & Enter Cafe <i class="fa-solid fa-arrow-right"></i>';
  }
}

function handleLogin(e) {
  e.preventDefault();
  const name = document.getElementById('loginName').value.trim();
  const phone = document.getElementById('loginPhone').value.trim();
  const pass = document.getElementById('loginPass').value;

  if (currentRole === 'staff' && pass !== '1234' && pass !== '') {
    alert("Invalid Staff Passcode! (Default: 1234)");
    return;
  }

  currentUser = { name, phone, role: currentRole };
  document.getElementById('displayUserName').innerText = name;
  document.getElementById('displayUserRole').innerText = currentRole.toUpperCase();
  document.getElementById('adminNavBtn').classList.toggle('hidden', currentRole !== 'staff');

  document.getElementById('loginModal').classList.add('hidden');
  document.getElementById('appContainer').classList.remove('hidden');

  if (typeof renderMenu === 'function') renderMenu('all');
  if (typeof renderTables === 'function') renderTables();
  if (typeof navigateTo === 'function') navigateTo('home');
}

function logout() {
  currentUser = null;
  document.getElementById('loginForm').reset();
  switchRole('customer');
  document.getElementById('appContainer').classList.add('hidden');
  document.getElementById('loginModal').classList.remove('hidden');
}
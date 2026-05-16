/* ===== AUTH.JS ===== */

// Toggle password visibility
function togglePass(inputId, iconId) {
  const inp = document.getElementById(inputId);
  const icon = document.getElementById(iconId);
  if (inp.type === 'password') {
    inp.type = 'text';
    icon.classList.replace('fa-eye', 'fa-eye-slash');
  } else {
    inp.type = 'password';
    icon.classList.replace('fa-eye-slash', 'fa-eye');
  }
}

// Password strength
function checkStrength(pass) {
  let score = 0;
  if (pass.length >= 8) score++;
  if (/[A-Z]/.test(pass)) score++;
  if (/[0-9]/.test(pass)) score++;
  if (/[^A-Za-z0-9]/.test(pass)) score++;
  return score;
}

const passInput = document.getElementById('signupPassword');
if (passInput) {
  passInput.addEventListener('input', () => {
    const score = checkStrength(passInput.value);
    const fill = document.getElementById('strengthFill');
    const label = document.getElementById('strengthLabel');
    const colors = ['#ff4d6d', '#ff9f43', '#ffd32a', '#00e5a0'];
    const labels = ['Weak', 'Fair', 'Good', 'Strong'];
    fill.style.width = `${score * 25}%`;
    fill.style.background = colors[score - 1] || 'transparent';
    label.textContent = score > 0 ? labels[score - 1] : '';
    label.style.color = colors[score - 1] || '';
  });
}

// ===== SIGNUP =====
const signupForm = document.getElementById('signupForm');
if (signupForm) {
  signupForm.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    const first = document.getElementById('firstName').value.trim();
    const last = document.getElementById('lastName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const pass = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('confirmPassword').value;
    const agree = document.getElementById('agreeTerms').checked;

    const setErr = (id, msg) => { document.getElementById(id).textContent = msg; if (msg) valid = false; };

    setErr('firstNameErr', first.length < 2 ? 'First name must be at least 2 characters' : '');
    setErr('lastNameErr', last.length < 2 ? 'Last name must be at least 2 characters' : '');
    setErr('emailErr', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Please enter a valid email address' : '');
    setErr('phoneErr', !/^\+?[\d\s\-]{8,15}$/.test(phone) ? 'Please enter a valid phone number' : '');
    setErr('passwordErr', pass.length < 8 ? 'Password must be at least 8 characters' : '');
    setErr('confirmErr', pass !== confirm ? 'Passwords do not match' : '');

    if (!agree) { valid = false; alert('Please agree to Terms of Service'); }

    if (!valid) return;

    // Check if email already exists
    const users = JSON.parse(localStorage.getItem('nextech_users') || '[]');
    if (users.find(u => u.email === email)) {
      document.getElementById('emailErr').textContent = 'This email is already registered';
      return;
    }

    // Save user
    users.push({ firstName: first, lastName: last, email, phone, password: pass });
    localStorage.setItem('nextech_users', JSON.stringify(users));

    // Animate button
    const btn = document.getElementById('signupBtn');
    btn.innerHTML = '<i class="fas fa-check"></i> Account Created!';
    btn.style.background = 'linear-gradient(135deg, #00e5a0, #00b47d)';

    setTimeout(() => { window.location.href = 'login.html'; }, 1200);
  });
}

// ===== LOGIN =====
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    const email = document.getElementById('loginEmail').value.trim();
    const pass = document.getElementById('loginPassword').value;

    const setErr = (id, msg) => { document.getElementById(id).textContent = msg; if (msg) valid = false; };
    setErr('loginEmailErr', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Please enter a valid email address' : '');
    setErr('loginPasswordErr', pass.length < 1 ? 'Please enter your password' : '');

    if (!valid) return;

    const users = JSON.parse(localStorage.getItem('nextech_users') || '[]');
    const user = users.find(u => u.email === email && u.password === pass);

    if (!user) {
      document.getElementById('loginPasswordErr').textContent = 'Invalid email or password';
      return;
    }

    // Set session
    const session = { email: user.email, name: `${user.firstName} ${user.lastName}`, loggedIn: true };
    localStorage.setItem('nextech_session', JSON.stringify(session));

    const btn = document.getElementById('loginBtn');
    btn.innerHTML = '<i class="fas fa-check"></i> Signed In!';
    btn.style.background = 'linear-gradient(135deg, #00e5a0, #00b47d)';

    setTimeout(() => { window.location.href = 'index.html'; }, 900);
  });
}

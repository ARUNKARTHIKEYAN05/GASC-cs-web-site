/* ========== LOGIN AUTHENTICATION SYSTEM ========== */

// Admin credentials (hardcoded)
const admin = { id: "admin", pass: "admin123" };

// Get login role from URL
function getLoginRole() {
  const params = new URLSearchParams(window.location.search);
  const role = params.get('role');
  return role ? role : 'student'; // Default to student if no role specified
}

// Initialize login page
window.addEventListener('DOMContentLoaded', function () {
  const role = getLoginRole();
  const titleEl = document.getElementById('loginTitle');
  const subtitleEl = document.getElementById('loginSubtitle');
  const pwdInput = document.getElementById('pwd');
  const dobInput = document.getElementById('dobInput');
  const pwdLabel = document.getElementById('pwdLabel');

  if (role === 'admin') {
    titleEl.textContent = 'Admin Login';
    subtitleEl.textContent = 'Enter admin credentials to manage students';
    pwdInput.style.display = 'block';
    dobInput.style.display = 'none';
    pwdLabel.textContent = 'Password';
  } else {
    titleEl.textContent = 'Student Login';
    subtitleEl.textContent = 'Enter your credentials to access your profile';
    pwdInput.style.display = 'none';
    dobInput.style.display = 'block';
    pwdLabel.textContent = 'Date of Birth';
  }
});

// Validate student login with admin-created data
function validateStudentLogin(studentId, dob) {
  const registeredStudents = JSON.parse(localStorage.getItem('registeredStudents') || '[]');
  
  console.log('Attempting student login...');
  console.log('Student ID:', studentId);
  console.log('DOB entered:', dob);
  console.log('Registered students:', registeredStudents);
  
  // Check if student exists with matching ID and DOB
  const student = registeredStudents.find(s => s.id === studentId && s.dob === dob);
  
  if (student) {
    console.log('Student found:', student);
  } else {
    console.log('Student not found with ID:', studentId, 'and DOB:', dob);
    // Log all students in the system for debugging
    registeredStudents.forEach(s => {
      console.log('Stored student:', s.id, 'DOB:', s.dob);
    });
  }
  
  return student !== undefined;
}

// Handle login form submission
function handleLogin(event) {
  event.preventDefault();

  const userId = document.getElementById('uid').value.trim();
  const role = getLoginRole();
  const alertBox = document.getElementById('alertBox');

  // Clear previous alerts
  alertBox.innerHTML = '';

  if (!userId) {
    showAlert('Please fill in all fields!', 'error');
    return;
  }

  let password;
  let success = false;

  if (role === 'student') {
    // For student, get DOB from date input
    const dobInput = document.getElementById('dobInput');
    if (!dobInput.value) {
      showAlert('Please fill in all fields!', 'error');
      return;
    }
    password = dobInput.value;
    
    // Validate student using admin-created data
    success = validateStudentLogin(userId, password);
    if (!success) {
      showAlert('Invalid Student ID or DOB! (Admin must add you first)', 'error');
      document.getElementById('dobInput').value = '';
      return;
    }
  } else if (role === 'admin') {
    // For admin, get password from password input
    password = document.getElementById('pwd').value;
    if (!password) {
      showAlert('Please fill in all fields!', 'error');
      return;
    }
    
    // Admin login
    success = userId === admin.id && password === admin.pass;
    if (!success) {
      showAlert('Invalid Admin Credentials!', 'error');
      document.getElementById('pwd').value = '';
      return;
    }
  }

  if (success) {
    // Store login info in localStorage
    localStorage.setItem('loginRole', role);
    localStorage.setItem('loginId', userId);
    
    console.log('Login successful!');
    console.log('Stored loginRole:', role);
    console.log('Stored loginId:', userId);
    
    showAlert('Login successful! Redirecting...', 'success');
    
    setTimeout(() => {
      if (role === 'admin') {
        console.log('Redirecting to admin dashboard...');
        window.location.href = 'admin-dashboard.html';
      } else {
        // Redirect student to student dashboard
        console.log('Redirecting to student dashboard...');
        window.location.href = 'student-dashboard.html';
      }
    }, 1500);
  }
}

// Show alert message
function showAlert(message, type) {
  const alertBox = document.getElementById('alertBox');
  const alertClass = type === 'error' ? 'alert-error' : 'alert-success';
  alertBox.innerHTML = `<div class="alert ${alertClass}">${message}</div>`;
}

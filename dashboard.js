// Load student data from localStorage
function loadStudentData() {
  const data = localStorage.getItem("studentData");
  return data ? JSON.parse(data) : {};
}

function saveToLocalStorage(data) {
  localStorage.setItem("studentData", JSON.stringify(data));
}

// Load faculty photos from localStorage
function loadFacultyPhotos() {
  const data = localStorage.getItem("facultyPhotos");
  return data ? JSON.parse(data) : {};
}

function saveFacultyPhotosToStorage(data) {
  localStorage.setItem("facultyPhotos", JSON.stringify(data));
}

// Check login status
window.addEventListener('DOMContentLoaded', function () {
  const isLoggedIn = sessionStorage.getItem('isLoggedIn');
  const userRole = sessionStorage.getItem('userRole');
  const userId = sessionStorage.getItem('userId');

  if (!isLoggedIn) {
    window.location.href = 'intex.html';
    return;
  }

  const titleEl = document.getElementById('dashboardTitle');
  const adminDashboard = document.getElementById('adminDashboard');
  const studentDashboard = document.getElementById('studentDashboard');

  if (userRole === 'admin') {
    titleEl.textContent = 'Admin Dashboard';
    adminDashboard.style.display = 'block';
    loadAdminPanel();
  } else {
    titleEl.textContent = 'Student Dashboard';
    studentDashboard.style.display = 'block';
    loadStudentPanel(userId);
  }
});

// Switch between tabs
function switchTab(tabName) {
  const btns = document.querySelectorAll('.tab-btn');
  const contents = document.querySelectorAll('.tab-content');

  btns.forEach(btn => btn.classList.remove('active'));
  contents.forEach(content => content.classList.remove('active'));

  if (tabName === 'students') {
    btns[0].classList.add('active');
    document.getElementById('studentsTab').classList.add('active');
  } else if (tabName === 'faculty') {
    btns[1].classList.add('active');
    document.getElementById('facultyTab').classList.add('active');
  }
}

// Save student data
function saveStudentData() {
  const studentId = document.getElementById('studentId').value.trim();
  const name = document.getElementById('studentName').value.trim();
  const dob = document.getElementById('studentDob').value;
  const roll = document.getElementById('studentRoll').value.trim();
  const email = document.getElementById('studentEmail').value.trim();
  const photoFile = document.getElementById('studentPhoto').files[0];

  if (!studentId || !name || !dob || !roll || !email) {
    alert('Please fill all fields!');
    return;
  }

  const reader = new FileReader();
  reader.onload = function (e) {
    const studentData = loadStudentData();
    studentData[studentId] = {
      id: studentId,
      name: name,
      dob: dob,
      roll: roll,
      email: email,
      photo: photoFile ? e.target.result : null
    };
    saveToLocalStorage(studentData);
    alert('Student data saved successfully! ✅');
    clearStudentForm();
    loadAdminPanel();
  };

  if (photoFile) {
    reader.readAsDataURL(photoFile);
  } else {
    const studentData = loadStudentData();
    studentData[studentId] = {
      id: studentId,
      name: name,
      dob: dob,
      roll: roll,
      email: email,
      photo: null
    };
    saveToLocalStorage(studentData);
    alert('Student data saved successfully! ✅');
    clearStudentForm();
    loadAdminPanel();
  }
}

// Clear student form
function clearStudentForm() {
  document.getElementById('studentId').value = '';
  document.getElementById('studentName').value = '';
  document.getElementById('studentDob').value = '';
  document.getElementById('studentRoll').value = '';
  document.getElementById('studentEmail').value = '';
  document.getElementById('studentPhoto').value = '';
}

// Load admin panel
function loadAdminPanel() {
  const studentData = loadStudentData();
  const listDiv = document.getElementById('studentsList');
  listDiv.innerHTML = '<h3 style="color: #0a1428; margin-top: 30px; margin-bottom: 20px; font-weight: 700;">Saved Students</h3>';

  if (Object.keys(studentData).length === 0) {
    listDiv.innerHTML += '<p style="color: #999; text-align: center; padding: 20px;">No students added yet</p>';
    return;
  }

  Object.keys(studentData).forEach(id => {
    const student = studentData[id];
    const studentHtml = `
      <div class="student-item">
        <div class="student-info">
          <p><strong>ID:</strong> ${student.id}</p>
          <p><strong>Name:</strong> ${student.name}</p>
          <p><strong>Roll No:</strong> ${student.roll}</p>
          <p><strong>Email:</strong> ${student.email}</p>
        </div>
        <button class="delete-btn" onclick="deleteStudent('${student.id}')">Delete</button>
      </div>
    `;
    listDiv.innerHTML += studentHtml;
  });
}

// Delete student
function deleteStudent(studentId) {
  if (confirm('Are you sure you want to delete this student?')) {
    const studentData = loadStudentData();
    delete studentData[studentId];
    saveToLocalStorage(studentData);
    loadAdminPanel();
  }
}

// Save faculty photo
function saveFacultyPhoto(initials) {
  const fileInput = document.getElementById(`facultyPhoto_${initials}`);
  const file = fileInput.files[0];

  if (!file) {
    alert('Please select a photo!');
    return;
  }

  const reader = new FileReader();
  reader.onload = function (e) {
    const facultyPhotos = loadFacultyPhotos();
    facultyPhotos[initials] = {
      initials: initials,
      photo: e.target.result
    };
    saveFacultyPhotosToStorage(facultyPhotos);
    alert(`Photo uploaded successfully! ✅`);
    fileInput.value = '';
  };

  reader.readAsDataURL(file);
}

// Load student panel
function loadStudentPanel(studentId) {
  const studentData = loadStudentData();
  const profileDiv = document.getElementById('studentProfile');

  if (studentData[studentId]) {
    const student = studentData[studentId];
    const profileHtml = `
      ${student.photo ? `<img src="${student.photo}" alt="Student Photo" class="profile-photo">` : '<div style="width:150px;height:150px;border-radius:50%;border:4px solid #ffc107;margin:0 auto 20px;display:flex;align-items:center;justify-content:center;background:rgba(255,193,7,.1);color:#ffc107;">No Photo</div>'}
      <h3>${student.name}</h3>
      <p><strong>Student ID:</strong> ${student.id}</p>
      <p><strong>Date of Birth:</strong> ${new Date(student.dob).toLocaleDateString()}</p>
      <p><strong>Roll No:</strong> ${student.roll}</p>
      <p><strong>Email:</strong> ${student.email}</p>
    `;
    profileDiv.innerHTML = profileHtml;
  } else {
    profileDiv.innerHTML = '<p style="color: #999; padding: 20px; text-align: center;">No profile data found. Please contact admin to add your details.</p>';
  }
}

// Logout
function logout() {
  sessionStorage.removeItem('userRole');
  sessionStorage.removeItem('userId');
  sessionStorage.removeItem('isLoggedIn');
  window.location.href = 'intex.html';
}

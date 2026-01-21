/* ========== STUDENT DASHBOARD FUNCTIONS ========== */

// Check student login on page load
window.addEventListener('DOMContentLoaded', function() {
  const loginRole = localStorage.getItem('loginRole');
  const loginId = localStorage.getItem('loginId');
  
  console.log('Student Dashboard - LoginRole:', loginRole, 'LoginId:', loginId);
  
  if (loginRole !== 'student' || !loginId) {
    alert('Unauthorized! Student access only. Please login again.');
    window.location.href = 'login.html?role=student';
    return;
  }
  
  displayStudentProfile();
});

// Display student profile
function displayStudentProfile() {
  const loginId = localStorage.getItem('loginId');
  const students = JSON.parse(localStorage.getItem('registeredStudents') || '[]');
  
  console.log('Displaying student profile for ID:', loginId);
  console.log('All registered students:', students);
  
  const student = students.find(s => s.id === loginId);
  
  if (!student) {
    console.log('Student not found in database!');
    document.getElementById('studentProfileCard').innerHTML = `
      <div style="text-align: center; padding: 40px;">
        <p class="error-message" style="color: #d32f2f; font-size: 16px; margin-bottom: 20px;">
          ❌ Student profile not found in the system!
        </p>
        <p style="color: #666; margin-bottom: 20px;">
          Your Student ID: <strong>${loginId}</strong>
        </p>
        <button onclick="studentLogout()" class="btn-primary" style="margin-top: 10px;">Go Back & Login Again</button>
      </div>
    `;
    return;
  }

  const photoHtml = student.photo ? `<img src="${student.photo}" alt="Profile Photo" class="profile-photo">` : '<div class="profile-photo-placeholder">📷</div>';

  const profileHTML = `
    <div class="profile-header">
      ${photoHtml}
      <div class="profile-info">
        <h1>${student.name}</h1>
        <p class="student-id">ID: <code>${student.id}</code></p>
      </div>
    </div>
    
    <div class="profile-details">
      <div class="detail-item">
        <label>Roll Number:</label>
        <p>${student.rollNo || 'Not provided'}</p>
      </div>
      <div class="detail-item">
        <label>Date of Birth:</label>
        <p>${formatDate(student.dob)}</p>
      </div>
      <div class="detail-item">
        <label>Email Address:</label>
        <p><a href="mailto:${student.email}">${student.email}</a></p>
      </div>
      <div class="detail-item">
        <label>Phone Number:</label>
        <p>${student.phone || 'Not provided'}</p>
      </div>
      <div class="detail-item">
        <label>Account Created:</label>
        <p>${student.createdDate}</p>
      </div>
    </div>

    ${student.address ? `
    <div style="margin-top:30px; padding:20px; background:#f5f5f5; border-radius:8px;">
      <h3 style="color:#0a1428; margin-top:0;">📍 Address Details</h3>
      <div class="detail-item">
        <label>Address:</label>
        <p>${student.address}</p>
      </div>
    </div>
    ` : ''}

    ${(student.acNumber || student.ifscCode) ? `
    <div style="margin-top:20px; padding:20px; background:#f5f5f5; border-radius:8px;">
      <h3 style="color:#0a1428; margin-top:0;">🏦 Bank Details</h3>
      <div class="detail-item">
        <label>Account Number:</label>
        <p><code>${student.acNumber || 'Not provided'}</code></p>
      </div>
      <div class="detail-item">
        <label>IFSC Code:</label>
        <p><code>${student.ifscCode || 'Not provided'}</code></p>
      </div>
    </div>
    ` : ''}

    ${(student.incomeCertNo || student.incomeCertPdf) ? `
    <div style="margin-top:20px; padding:20px; background:#f5f5f5; border-radius:8px;">
      <h3 style="color:#0a1428; margin-top:0;">📄 Income Certificate</h3>
      ${student.incomeCertNo ? `
      <div class="detail-item">
        <label>Certificate Number:</label>
        <p><code>${student.incomeCertNo}</code></p>
      </div>
      ` : ''}
      ${student.incomeCertPdf ? `
      <div class="detail-item">
        <label>Uploaded Document:</label>
        <p>
          <button onclick="downloadIncomeDoc()" style="background:#2196f3; color:#fff; border:none; padding:10px 20px; border-radius:4px; cursor:pointer; font-weight:600;">
            📥 Download Income Certificate
          </button>
        </p>
      </div>
      ` : ''}
    </div>
    ` : ''}

    ${(student.communityCertNo || student.communityCertPdf) ? `
    <div style="margin-top:20px; padding:20px; background:#f5f5f5; border-radius:8px;">
      <h3 style="color:#0a1428; margin-top:0;">📋 Community Certificate</h3>
      ${student.communityCertNo ? `
      <div class="detail-item">
        <label>Certificate Number:</label>
        <p><code>${student.communityCertNo}</code></p>
      </div>
      ` : ''}
      ${student.communityCertPdf ? `
      <div class="detail-item">
        <label>Uploaded Document:</label>
        <p>
          <button onclick="downloadCommunityDoc()" style="background:#4caf50; color:#fff; border:none; padding:10px 20px; border-radius:4px; cursor:pointer; font-weight:600;">
            📥 Download Community Certificate
          </button>
        </p>
      </div>
      ` : ''}
    </div>
    ` : ''}

    <div class="profile-actions">
      <button onclick="window.location.href='intex.html'" class="btn-action">Explore Department</button>
      <button onclick="registerEvent()" class="btn-action">Register for Events</button>
    </div>
  `;

  document.getElementById('studentProfileCard').innerHTML = profileHTML;
}

// Format date
function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

// Register for event
function registerEvent() {
  alert('Thank you for registering! We will send event details to your registered email.');
}

// Download income certificate
function downloadIncomeDoc() {
  const loginId = localStorage.getItem('loginId');
  const students = JSON.parse(localStorage.getItem('registeredStudents') || '[]');
  const student = students.find(s => s.id === loginId);
  
  if (student && student.incomeCertPdf) {
    const link = document.createElement('a');
    link.href = student.incomeCertPdf;
    link.download = `Income_Certificate_${student.id}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

// Download community certificate
function downloadCommunityDoc() {
  const loginId = localStorage.getItem('loginId');
  const students = JSON.parse(localStorage.getItem('registeredStudents') || '[]');
  const student = students.find(s => s.id === loginId);
  
  if (student && student.communityCertPdf) {
    const link = document.createElement('a');
    link.href = student.communityCertPdf;
    link.download = `Community_Certificate_${student.id}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

// Student logout
function studentLogout() {
  if (confirm('Are you sure you want to logout?')) {
    localStorage.removeItem('loginRole');
    localStorage.removeItem('loginId');
    window.location.href = 'intex.html';
  }
}

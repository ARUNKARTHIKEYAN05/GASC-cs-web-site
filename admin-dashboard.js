/* ========== ADMIN DASHBOARD FUNCTIONS ========== */

// Check admin login on page load
window.addEventListener('DOMContentLoaded', function() {
  const loginRole = localStorage.getItem('loginRole');
  const loginId = localStorage.getItem('loginId');
  
  if (loginRole !== 'admin' || loginId !== 'admin') {
    alert('Unauthorized! Admin access only.');
    window.location.href = 'login.html';
  }
  
  displayStudents();
});

// Initialize students data in localStorage if not present
function initializeStudentsData() {
  if (!localStorage.getItem('registeredStudents')) {
    localStorage.setItem('registeredStudents', JSON.stringify([]));
  }
}

// Add new student
function addStudent() {
  const studentId = document.getElementById('studentId').value.trim();
  const studentName = document.getElementById('studentName').value.trim();
  const studentDob = document.getElementById('studentDob').value;
  const studentEmail = document.getElementById('studentEmail').value.trim();
  const studentPhone = document.getElementById('studentPhone').value.trim();
  const studentRollNo = document.getElementById('studentRollNo').value.trim();
  const studentAddress = document.getElementById('studentAddress').value.trim();
  const studentAcNumber = document.getElementById('studentAcNumber').value.trim();
  const studentIFSC = document.getElementById('studentIFSC').value.trim();
  const studentIncomeCertNo = document.getElementById('studentIncomeCertNo').value.trim();
  const studentCommunityCertNo = document.getElementById('studentCommunityCertNo').value.trim();
  const studentPhotoInput = document.getElementById('studentPhoto');
  const studentIncomePdfInput = document.getElementById('studentIncomeCertPdf');
  const studentCommunityPdfInput = document.getElementById('studentCommunityCertPdf');

  // Validation - Only mandatory fields: ID, Name, DOB, Phone, Roll No
  if (!studentId || !studentName || !studentDob || !studentPhone || !studentRollNo) {
    alert('Please fill in all mandatory fields: Student ID, Full Name, Date of Birth, Phone Number, and Roll Number!');
    return;
  }

  // Validate Student ID format (C23UG202CSC001 to C23UG202CSC045)
  const idRegex = /^C23UG202CSC(\d{3})$/;
  const match = studentId.match(idRegex);
  
  if (!match) {
    alert('Invalid Student ID format! Use: C23UG202CSC001');
    return;
  }

  const num = parseInt(match[1], 10);
  if (num < 1 || num > 45) {
    alert('Student ID must be between C23UG202CSC001 and C23UG202CSC045');
    return;
  }

  // Check if student ID already exists
  const students = JSON.parse(localStorage.getItem('registeredStudents') || '[]');
  if (students.find(s => s.id === studentId)) {
    alert('This Student ID already exists!');
    return;
  }

  // Handle both photo and PDF uploads
  let photoData = null;
  let incomeData = null;
  let communityData = null;
  let photoLoaded = false;
  let incomeLoaded = false;
  let communityLoaded = false;

  // Function to save student after files are loaded
  function saveStudent() {
    const newStudent = {
      id: studentId,
      name: studentName,
      dob: studentDob,
      email: studentEmail,
      phone: studentPhone,
      rollNo: studentRollNo,
      address: studentAddress,
      acNumber: studentAcNumber,
      ifscCode: studentIFSC,
      incomeCertNo: studentIncomeCertNo,
      incomeCertPdf: incomeData,
      communityCertNo: studentCommunityCertNo,
      communityCertPdf: communityData,
      photo: photoData,
      createdDate: new Date().toLocaleString()
    };

    students.push(newStudent);
    localStorage.setItem('registeredStudents', JSON.stringify(students));

    // Clear form
    document.getElementById('studentId').value = '';
    document.getElementById('studentName').value = '';
    document.getElementById('studentDob').value = '';
    document.getElementById('studentEmail').value = '';
    document.getElementById('studentPhone').value = '';
    document.getElementById('studentRollNo').value = '';
    document.getElementById('studentAddress').value = '';
    document.getElementById('studentAcNumber').value = '';
    document.getElementById('studentIFSC').value = '';
    document.getElementById('studentIncomeCertNo').value = '';
    document.getElementById('studentCommunityCertNo').value = '';
    document.getElementById('studentPhoto').value = '';
    document.getElementById('studentIncomeCertPdf').value = '';
    document.getElementById('studentCommunityCertPdf').value = '';

    alert('Student added successfully!');
    displayStudents();
  }

  // Check if all files are loaded
  function checkAllLoaded() {
    if (photoLoaded && incomeLoaded && communityLoaded) {
      saveStudent();
    }
  }

  // Handle photo upload
  if (studentPhotoInput.files.length > 0) {
    const file = studentPhotoInput.files[0];
    const reader = new FileReader();
    reader.onload = function(e) {
      photoData = e.target.result;
      photoLoaded = true;
      checkAllLoaded();
    };
    reader.readAsDataURL(file);
  } else {
    photoLoaded = true;
  }

  // Handle income certificate PDF upload
  if (studentIncomePdfInput.files.length > 0) {
    const file = studentIncomePdfInput.files[0];
    const reader = new FileReader();
    reader.onload = function(e) {
      incomeData = e.target.result;
      incomeLoaded = true;
      checkAllLoaded();
    };
    reader.readAsDataURL(file);
  } else {
    incomeLoaded = true;
  }

  // Handle community certificate PDF upload
  if (studentCommunityPdfInput.files.length > 0) {
    const file = studentCommunityPdfInput.files[0];
    const reader = new FileReader();
    reader.onload = function(e) {
      communityData = e.target.result;
      communityLoaded = true;
      checkAllLoaded();
    };
    reader.readAsDataURL(file);
  } else {
    communityLoaded = true;
  }
}

// Display all registered students
function displayStudents() {
  initializeStudentsData();
  const students = JSON.parse(localStorage.getItem('registeredStudents') || '[]');
  const listContainer = document.getElementById('studentsList');

  if (students.length === 0) {
    listContainer.innerHTML = '<p class="empty-message">No students registered yet</p>';
    return;
  }

  let table = '<table class="students-table"><thead><tr><th>Photo</th><th>Student ID</th><th>Name</th><th>DOB (Password)</th><th>Email</th><th>Added Date</th><th>Actions</th></tr></thead><tbody>';

  students.forEach((student, index) => {
    const photoHtml = student.photo ? `<img src="${student.photo}" style="width:50px; height:50px; border-radius:50%; object-fit:cover;">` : '<span style="color:#999;">No Photo</span>';
    table += `<tr>
      <td>${photoHtml}</td>
      <td><code>${student.id}</code></td>
      <td>${student.name}</td>
      <td><code>${student.dob}</code></td>
      <td>${student.email}</td>
      <td>${student.createdDate}</td>
      <td>
        <button onclick="openEditModal(${index})" class="btn-edit">Edit</button>
        <button onclick="deleteStudent(${index})" class="btn-delete">Delete</button>
      </td>
    </tr>`;
  });

  table += '</tbody></table>';
  listContainer.innerHTML = table;
}

// Delete student
function deleteStudent(index) {
  if (confirm('Are you sure you want to delete this student?')) {
    const students = JSON.parse(localStorage.getItem('registeredStudents') || '[]');
    students.splice(index, 1);
    localStorage.setItem('registeredStudents', JSON.stringify(students));
    displayStudents();
    alert('Student deleted successfully!');
  }
}

// Search students
function searchStudents() {
  const searchValue = document.getElementById('searchStudent').value.toLowerCase().trim();
  const students = JSON.parse(localStorage.getItem('registeredStudents') || '[]');
  const listContainer = document.getElementById('studentsList');

  if (searchValue === '') {
    // If search is empty, display all students
    displayStudents();
    return;
  }

  // Filter students based on search value
  const filteredStudents = students.filter(student => {
    const matchName = student.name.toLowerCase().includes(searchValue);
    const matchId = student.id.toLowerCase().includes(searchValue);
    const matchEmail = student.email.toLowerCase().includes(searchValue);
    const matchRollNo = (student.rollNo && student.rollNo.toLowerCase().includes(searchValue)) || false;
    return matchName || matchId || matchEmail || matchRollNo;
  });

  if (filteredStudents.length === 0) {
    listContainer.innerHTML = '<p class="empty-message">No students found matching your search</p>';
    return;
  }

  // Build table with filtered results
  let table = '<table class="students-table"><thead><tr><th>Photo</th><th>Student ID</th><th>Name</th><th>DOB (Password)</th><th>Email</th><th>Added Date</th><th>Actions</th></tr></thead><tbody>';

  filteredStudents.forEach((student) => {
    // Find the actual index in the original array
    const actualIndex = students.findIndex(s => s.id === student.id);
    const photoHtml = student.photo ? `<img src="${student.photo}" style="width:50px; height:50px; border-radius:50%; object-fit:cover;">` : '<span style="color:#999;">No Photo</span>';
    table += `<tr>
      <td>${photoHtml}</td>
      <td><code>${student.id}</code></td>
      <td>${student.name}</td>
      <td><code>${student.dob}</code></td>
      <td>${student.email}</td>
      <td>${student.createdDate}</td>
      <td>
        <button onclick="openEditModal(${actualIndex})" class="btn-edit">Edit</button>
        <button onclick="deleteStudent(${actualIndex})" class="btn-delete">Delete</button>
      </td>
    </tr>`;
  });

  table += '</tbody></table>';
  listContainer.innerHTML = table;
}

// Clear search
function clearSearch() {
  document.getElementById('searchStudent').value = '';
  displayStudents();
}

// Open edit modal
let currentEditIndex = null;
function openEditModal(index) {
  currentEditIndex = index;
  const students = JSON.parse(localStorage.getItem('registeredStudents') || '[]');
  const student = students[index];

  // Populate form with current student data
  document.getElementById('editStudentId').value = student.id;
  document.getElementById('editStudentName').value = student.name;
  document.getElementById('editStudentDob').value = student.dob;
  document.getElementById('editStudentEmail').value = student.email;
  document.getElementById('editStudentPhone').value = student.phone || '';
  document.getElementById('editStudentRollNo').value = student.rollNo || '';
  document.getElementById('editStudentAddress').value = student.address || '';
  document.getElementById('editStudentAcNumber').value = student.acNumber || '';
  document.getElementById('editStudentIFSC').value = student.ifscCode || '';
  document.getElementById('editStudentIncomeCertNo').value = student.incomeCertNo || '';
  document.getElementById('editStudentCommunityCertNo').value = student.communityCertNo || '';
  
  // Show current photo preview
  const photoPreviewDiv = document.getElementById('currentPhotoPreview');
  if (student.photo) {
    photoPreviewDiv.innerHTML = `<img src="${student.photo}" style="max-width: 150px; max-height: 150px; border-radius: 8px;">`;
  } else {
    photoPreviewDiv.innerHTML = '<p style="color: #999;">No current photo</p>';
  }

  // Show current Income Certificate PDF preview
  const incomePreviewDiv = document.getElementById('currentIncomePdfPreview');
  if (student.incomeCertPdf) {
    incomePreviewDiv.innerHTML = `<div style="background:#e8f5e9; padding:10px; border-radius:4px;">
      <p style="color: #2e7d32; margin: 0; font-weight:600;">✓ PDF Uploaded</p>
      <button type="button" onclick="deleteIncomeDoc()" style="margin-top:8px; background:#d32f2f; color:#fff; border:none; padding:6px 12px; border-radius:4px; cursor:pointer; font-size:12px;">Remove Document</button>
    </div>`;
  } else {
    incomePreviewDiv.innerHTML = '<p style="color: #999;">No current PDF</p>';
  }

  // Show current Community Certificate PDF preview
  const communityPreviewDiv = document.getElementById('currentCommunityPdfPreview');
  if (student.communityCertPdf) {
    communityPreviewDiv.innerHTML = `<div style="background:#e8f5e9; padding:10px; border-radius:4px;">
      <p style="color: #2e7d32; margin: 0; font-weight:600;">✓ PDF Uploaded</p>
      <button type="button" onclick="deleteCommunityDoc()" style="margin-top:8px; background:#d32f2f; color:#fff; border:none; padding:6px 12px; border-radius:4px; cursor:pointer; font-size:12px;">Remove Document</button>
    </div>`;
  } else {
    communityPreviewDiv.innerHTML = '<p style="color: #999;">No current PDF</p>';
  }

  // Reset file inputs
  document.getElementById('editStudentPhoto').value = '';
  document.getElementById('editStudentIncomeCertPdf').value = '';
  document.getElementById('editStudentCommunityCertPdf').value = '';

  // Show modal
  const editModal = document.getElementById('editModal');
  editModal.style.display = 'block';
}

// Close edit modal
function closeEditModal() {
  document.getElementById('editModal').style.display = 'none';
  currentEditIndex = null;
  document.getElementById('editForm').reset();
}

// Save edited student
function saveEditStudent() {
  const id = document.getElementById('editStudentId').value.trim();
  const name = document.getElementById('editStudentName').value.trim();
  const dob = document.getElementById('editStudentDob').value;
  const email = document.getElementById('editStudentEmail').value.trim();
  const phone = document.getElementById('editStudentPhone').value.trim();
  const rollNo = document.getElementById('editStudentRollNo').value.trim();
  const address = document.getElementById('editStudentAddress').value.trim();
  const acNumber = document.getElementById('editStudentAcNumber').value.trim();
  const ifscCode = document.getElementById('editStudentIFSC').value.trim();
  const incomeCertNo = document.getElementById('editStudentIncomeCertNo').value.trim();
  const communityCertNo = document.getElementById('editStudentCommunityCertNo').value.trim();
  const photoFile = document.getElementById('editStudentPhoto').files[0];
  const incomeFile = document.getElementById('editStudentIncomeCertPdf').files[0];
  const communityFile = document.getElementById('editStudentCommunityCertPdf').files[0];

  // Validation - Only mandatory fields: Name, DOB, Phone, Roll No
  if (!name || !dob || !phone || !rollNo) {
    alert('Please fill in all mandatory fields (Full Name, Date of Birth, Phone Number, Roll Number)');
    return;
  }

  if (email && !email.includes('@')) {
    alert('Please enter a valid email address');
    return;
  }

  const students = JSON.parse(localStorage.getItem('registeredStudents') || '[]');
  const student = students[currentEditIndex];

  // Update all fields
  student.name = name;
  student.dob = dob;
  student.email = email;
  student.phone = phone;
  student.rollNo = rollNo;
  student.address = address;
  student.acNumber = acNumber;
  student.ifscCode = ifscCode;
  student.incomeCertNo = incomeCertNo;
  student.communityCertNo = communityCertNo;

  // Save to localStorage
  localStorage.setItem('registeredStudents', JSON.stringify(students));

  // Handle file uploads asynchronously
  let filesToProcess = 0;
  let filesProcessed = 0;

  function checkComplete() {
    filesProcessed++;
    if (filesProcessed === filesToProcess) {
      // Save again after all files are processed
      localStorage.setItem('registeredStudents', JSON.stringify(students));
      closeEditModal();
      displayStudents();
      alert('Student information updated successfully!');
    }
  }

  // Count files to process
  if (photoFile) filesToProcess++;
  if (incomeFile) filesToProcess++;
  if (communityFile) filesToProcess++;

  // If no files to process, save immediately
  if (filesToProcess === 0) {
    closeEditModal();
    displayStudents();
    alert('Student information updated successfully!');
    return;
  }

  // Handle photo update
  if (photoFile) {
    const reader = new FileReader();
    reader.onload = function(e) {
      student.photo = e.target.result;
      checkComplete();
    };
    reader.readAsDataURL(photoFile);
  }

  // Handle income certificate PDF update
  if (incomeFile) {
    const reader = new FileReader();
    reader.onload = function(e) {
      student.incomeCertPdf = e.target.result;
      checkComplete();
    };
    reader.readAsDataURL(incomeFile);
  }

  // Handle community certificate PDF update
  if (communityFile) {
    const reader = new FileReader();
    reader.onload = function(e) {
      student.communityCertPdf = e.target.result;
      checkComplete();
    };
    reader.readAsDataURL(communityFile);
  }
}

// Delete income certificate document
function deleteIncomeDoc() {
  if (confirm('Are you sure you want to remove the income certificate?')) {
    const students = JSON.parse(localStorage.getItem('registeredStudents') || '[]');
    const student = students[currentEditIndex];
    student.incomeCertPdf = null;
    
    const incomePreviewDiv = document.getElementById('currentIncomePdfPreview');
    incomePreviewDiv.innerHTML = '<p style="color: #999;">No current PDF</p>';
  }
}

// Delete community certificate document
function deleteCommunityDoc() {
  if (confirm('Are you sure you want to remove the community certificate?')) {
    const students = JSON.parse(localStorage.getItem('registeredStudents') || '[]');
    const student = students[currentEditIndex];
    student.communityCertPdf = null;
    
    const communityPreviewDiv = document.getElementById('currentCommunityPdfPreview');
    communityPreviewDiv.innerHTML = '<p style="color: #999;">No current PDF</p>';
  }
}

// Admin logout
function adminLogout() {
  if (confirm('Are you sure you want to logout?')) {
    localStorage.removeItem('loginRole');
    localStorage.removeItem('loginId');
    window.location.href = 'intex.html';
  }
}

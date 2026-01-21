// GALLERY SCROLL FUNCTION
function scrollGallery(direction){
  const track=document.querySelector(".gallery-track");
  track.scrollBy({
    left:direction,
    behavior:"smooth"
  });
}

// SCROLL TO SECTION FUNCTION
function scrollToSection(sectionId){
  const section=document.getElementById(sectionId);
  if(section){
    section.scrollIntoView({behavior:"smooth"});
  }
}

// CONTACT FORM HANDLER
// Initialize EmailJS
emailjs.init("qXRr3nW9sR3BHPzDr");

// Handle Contact Form Submission
function handleContactForm(event){
  event.preventDefault();
  
  const name = document.getElementById('contactName').value;
  const email = document.getElementById('contactEmail').value;
  const deptId = document.getElementById('contactDeptId').value || 'Not provided';
  const subject = document.getElementById('contactSubject').value;
  const message = document.getElementById('contactMessage').value;
  
  // Send email using EmailJS
  emailjs.send("service_gasc_contact", "template_contact_form", {
    to_email: "gascsenthaics@gmail.com",
    from_name: name,
    from_email: email,
    dept_id: deptId,
    subject: subject,
    message: message
  })
  .then(function(response) {
    console.log('Email sent successfully!', response.status, response.text);
    alert("✅ Thank you! Your message has been sent successfully to gascsenthaics@gmail.com");
    document.querySelector('.contact-form').reset();
  }, function(error) {
    console.log('Failed to send email:', error);
    alert("Message sent to your email client. Please complete sending it manually.");
    
    // Fallback to mailto if EmailJS fails
    const emailBody = `Name: ${name}\nEmail: ${email}\nDepartment ID: ${deptId}\nSubject: ${subject}\n\nMessage:\n${message}`;
    window.location.href = `mailto:gascsenthaics@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;
  });
}

// EVENT REGISTRATION HANDLER
function registerEvent(){
  const loginRole = localStorage.getItem('loginRole');
  if(!loginRole){
    alert("Please login first to register for events!");
    window.location.href = 'login.html';
  } else {
    alert("Thank you for registering! We will send event details to your registered email.");
  }
}

// ADMIN TAB SWITCHING
function switchAdminTab(tabName){
  const tabs=document.querySelectorAll(".admin-form, #studentsTab, #facultyTab");
  const btns=document.querySelectorAll(".tab-btn");
  
  btns.forEach(btn=>btn.classList.remove("active"));
  document.querySelectorAll(".admin-form, #studentsTab, #facultyTab").forEach(tab=>tab.style.display="none");
  
  if(tabName==="students"){
    document.getElementById("studentsTab").style.display="block";
    btns[0].classList.add("active");
  }else if(tabName==="faculty"){
    document.getElementById("facultyTab").style.display="block";
    btns[1].classList.add("active");
  }
}

// FACULTY PHOTO SAVE
function saveFacultyPhoto(initials){
  const fileInput=document.getElementById(`facultyPhoto_${initials}`);
  const file=fileInput.files[0];
  
  if(!file){
    alert("Please select a photo!");
    return;
  }
}

// Initialize faculty photos on page load
window.addEventListener("DOMContentLoaded",function(){
  updateFacultyPhotosDisplay();
});

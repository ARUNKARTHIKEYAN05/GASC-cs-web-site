# Login Credentials - GASC CS Department

## Login System Overview
The simplified login system supports two roles:
- **Admin**: Fixed credentials for administrative access
- **Student**: Data-driven authentication using localStorage with DOB-based passwords

---

## Admin Login

**Role:** Admin  
**User ID:** `admin`  
**Password:** `admin123`

---

## Student Login

**Student ID Format:** `C23UG202CSC001` to `C23UG202CSC045`  
**Password Format:** Date of Birth in `YYYY-MM-DD` format

### Sample Student Credentials (45 students pre-loaded):

| ID | Name | DOB | Password |
|---|---|---|---|
| C23UG202CSC001 | John Smith | 2003-05-15 | 2003-05-15 |
| C23UG202CSC002 | Sarah Johnson | 2003-06-20 | 2003-06-20 |
| C23UG202CSC003 | Michael Brown | 2004-01-10 | 2004-01-10 |
| C23UG202CSC004 | Emily Davis | 2003-08-25 | 2003-08-25 |
| C23UG202CSC005 | David Wilson | 2003-11-30 | 2003-11-30 |
| C23UG202CSC006 | Jessica Martinez | 2004-02-14 | 2004-02-14 |
| C23UG202CSC007 | Robert Taylor | 2003-03-22 | 2003-03-22 |
| C23UG202CSC008 | Laura Anderson | 2004-04-11 | 2004-04-11 |
| C23UG202CSC009 | James Thomas | 2003-07-18 | 2003-07-18 |
| C23UG202CSC010 | Maria Garcia | 2004-09-05 | 2004-09-05 |
| C23UG202CSC011 | Daniel Lee | 2003-10-12 | 2003-10-12 |
| C23UG202CSC012 | Anna White | 2003-12-08 | 2003-12-08 |
| C23UG202CSC013 | Christopher Harris | 2004-05-19 | 2004-05-19 |
| C23UG202CSC014 | Sophia Martin | 2003-09-26 | 2003-09-26 |
| C23UG202CSC015 | Matthew Clark | 2004-01-30 | 2004-01-30 |
| C23UG202CSC016 | Olivia Rodriguez | 2003-06-09 | 2003-06-09 |
| C23UG202CSC017 | Joseph Lewis | 2004-03-17 | 2004-03-17 |
| C23UG202CSC018 | Ava Walker | 2003-04-24 | 2003-04-24 |
| C23UG202CSC019 | Thomas Hall | 2004-08-02 | 2004-08-02 |
| C23UG202CSC020 | Isabella Allen | 2003-11-13 | 2003-11-13 |
| C23UG202CSC021 | Charles Young | 2004-02-28 | 2004-02-28 |
| C23UG202CSC022 | Mia Hernandez | 2003-07-06 | 2003-07-06 |
| C23UG202CSC023 | Ryan King | 2004-05-31 | 2004-05-31 |
| C23UG202CSC024 | Charlotte Wright | 2003-08-19 | 2003-08-19 |
| C23UG202CSC025 | Benjamin Lopez | 2004-04-10 | 2004-04-10 |
| C23UG202CSC026 | Amelia Hill | 2003-09-27 | 2003-09-27 |
| C23UG202CSC027 | Lucas Scott | 2004-06-15 | 2004-06-15 |
| C23UG202CSC028 | Harper Green | 2003-10-05 | 2003-10-05 |
| C23UG202CSC029 | Henry Adams | 2004-03-22 | 2004-03-22 |
| C23UG202CSC030 | Evelyn Nelson | 2003-11-18 | 2003-11-18 |
| C23UG202CSC031 | Alexander Carter | 2004-07-08 | 2004-07-08 |
| C23UG202CSC032 | Abigail Mitchell | 2003-05-25 | 2003-05-25 |
| C23UG202CSC033 | Mason Perez | 2004-02-12 | 2004-02-12 |
| C23UG202CSC034 | Emily Roberts | 2003-08-30 | 2003-08-30 |
| C23UG202CSC035 | Michael Phillips | 2004-04-03 | 2004-04-03 |
| C23UG202CSC036 | Scarlett Campbell | 2003-09-14 | 2003-09-14 |
| C23UG202CSC037 | Ethan Parker | 2004-06-21 | 2004-06-21 |
| C23UG202CSC038 | Ella Evans | 2003-10-07 | 2003-10-07 |
| C23UG202CSC039 | Logan Edwards | 2004-01-19 | 2004-01-19 |
| C23UG202CSC040 | Avery Collins | 2003-07-11 | 2003-07-11 |
| C23UG202CSC041 | Aiden Stewart | 2004-05-28 | 2004-05-28 |
| C23UG202CSC042 | Mila Sanchez | 2003-11-04 | 2003-11-04 |
| C23UG202CSC043 | Jackson Morris | 2004-03-09 | 2004-03-09 |
| C23UG202CSC044 | Charlotte Rogers | 2003-08-16 | 2003-08-16 |
| C23UG202CSC045 | Liam Morgan | 2004-02-21 | 2004-02-21 |

---

## Login Features

✅ **Role Selector** - Choose between Student and Admin roles  
✅ **Real-time Validation** - Student ID format and DOB checking  
✅ **Success/Error Alerts** - Visual feedback for login attempts  
✅ **localStorage Integration** - Student data pre-loaded on first load  
✅ **Responsive Design** - Works on desktop, tablet, and mobile devices  
✅ **Smooth Transitions** - Professional animations and transitions  
✅ **Auto-redirect** - Successful login redirects to home page (intex.html)

---

## Files

- **index.html** - Login page with role selector and form
- **style.css** - Professional, responsive styling for login interface
- **script.js** - Authentication logic with admin/student validation
- **intex.html** - Home page (redirected after successful login)

---

## Technical Details

### Student ID Validation
- Format: `C23UG202CSC` followed by 3 digits (001-045)
- Range: C23UG202CSC001 to C23UG202CSC045
- Invalid IDs outside this range are rejected

### Password Validation
- **Admin**: Hardcoded as `admin123`
- **Student**: Must match DOB from localStorage (YYYY-MM-DD format)
- DOB is stored with each student record

### Data Storage
- Student data stored in `localStorage['studentsData']`
- Login credentials stored in `localStorage['loginRole']` and `localStorage['loginId']`
- Data persists across browser sessions

---

## How to Test

### Test Admin Login:
1. Open index.html
2. Select "Admin" role
3. Enter ID: `admin`
4. Enter Password: `admin123`
5. Click Login → Should redirect to home page after 2 seconds

### Test Student Login (Example):
1. Open index.html
2. Select "Student" role (default)
3. Enter ID: `C23UG202CSC001`
4. Enter Password: `2003-05-15`
5. Click Login → Should redirect to home page after 2 seconds

### Test Invalid Login:
1. Enter any invalid Student ID (e.g., `C23UG202CSC099`)
2. Error message: "✗ Invalid student ID or DOB!"
3. Password field is cleared for security

# ✅ ToDo List Web Application – Case Study 02

This is a **simple yet functional ToDo List Web Application** built using  
**HTML, CSS, JavaScript**, and **Bootstrap**.  
The project demonstrates key JavaScript concepts such as:

- **Login validation**
- **Callback Functions**
- **Promises**
- **API integration**
- DOM manipulation

This project was developed as part of **Case Study 02 – ToDoList Workshop**.

---

## 📌 Case Study Requirements

### ✔️ 1. Login Page
- User must log in using:
  - **Username:** admin  
  - **Password:** 12345  
- Validate login credentials.
- If login is successful → Redirect to main page using a **Callback Function**.
- If login fails → Display an error message.

---

### ✔️ 2. Main Page (After Login)

#### Navbar must include:
- **Todo List**
- **Logout**

---

### ✔️ 3. ToDo List Page
- Retrieve tasks from this API:  
  👉 https://jsonplaceholder.typicode.com/todos

- Display all todos in list or card format.
- Allow the user to **mark tasks as completed**.
- When **5 tasks** are marked as completed:
  - Show alert:  
    **"Congrats. 5 Tasks have been Successfully Completed"**
  - This feature must use a **Promise()** for validation.

---

### ✔️ 4. Logout Functionality
- Clicking **Logout** should take the user back to the login page.
- Session should be cleared.

---

### ✔️ 5. UI Requirements
- The entire UI must be responsive.
- Use **Bootstrap** or any responsive CSS framework.
- Clean and simple design.

---

## 🗂️ Project Structure


TODO-LIST/
├── images/ # Icons, assets
├── index.html # Login page
├── main.html # Main dashboard + navbar
├── main.js # ToDo list logic (API fetch, completion count)
├── script.js # Login validation + callback navigation
├── style.css # Custom styling


---

## 🧪 Key Features Implemented

✔ Login validation with fixed username/password  
✔ Callback function used for page redirection  
✔ Fetch API used to retrieve todos  
✔ Mark todos as completed  
✔ Promise executes alert after 5 completed tasks  
✔ Responsive UI using Bootstrap  
✔ Logout navigation implemented  

---

## 🚀 How to Run

### Option 1: Live via GitHub Pages
(If deployed — add link here)

### Option 2: Local Run
1. Clone the repository:
```bash
git clone https://github.com/Raheena-07/TODO-LIST.git
Open index.html in your browser.

No server needed — this is a static application.

🛠️ Technologies Used

HTML5

CSS3

JavaScript

Bootstrap

Fetch API

Promises

Callback Functions

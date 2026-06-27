// Get student from Local Storage

const student = JSON.parse(localStorage.getItem("student"));

if (!student) {

    window.location.href = "login.html";

}

// Display details

document.getElementById("studentName").innerHTML = student.name;

document.getElementById("name").innerHTML = student.name;

document.getElementById("email").innerHTML = student.email;

document.getElementById("department").innerHTML = student.department;

document.getElementById("year").innerHTML = student.year;

// Logout

function logout() {

    localStorage.removeItem("token");

    localStorage.removeItem("student");

    window.location.href = "login.html";

}
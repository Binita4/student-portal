console.log("LOGIN JS LOADED");
const form = document.getElementById("loginForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const student = {

        email: document.getElementById("email").value,

        password: document.getElementById("password").value

    };

    try {

        const response = await fetch("http://localhost:5000/api/student/login", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(student)

        });

        const data = await response.json();

        const message = document.getElementById("message");

        if (response.ok) {

            // Save JWT Token
            localStorage.setItem("token", data.token);

            // Save Student Details
            localStorage.setItem("student", JSON.stringify(data.student));

            message.innerHTML =
                "<span class='text-success'>Login Successful...</span>";

            // Redirect after 1 second
            setTimeout(() => {

                window.location.href = "dashboard.html";

            }, 1000);

        }

        else {

            message.innerHTML =
                "<span class='text-danger'>" + data.message + "</span>";

        }

    }

    catch (error) {

    console.error(error);

    document.getElementById("message").innerHTML =
        "<span class='text-danger'>" + error.message + "</span>";

}

});
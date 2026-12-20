const API_URL = "/api/employees";

const employeeForm = document.getElementById("employeeForm");
const employeesList = document.getElementById("employeesList");

// TOKEN YA MTUMIAJI
function getToken() {
    return localStorage.getItem("token");
}

// KUSAJILI MFANYAKAZI
employeeForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const employeeData = {
        full_name: document.getElementById("full_name").value.trim(),
        email: document.getElementById("email").value.trim(),
        password: document.getElementById("password").value,
        role: document.getElementById("role").value
    };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + getToken()
            },
            body: JSON.stringify(employeeData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Usajili umeshindikana");
        }

        alert(result.message);
        employeeForm.reset();

        getEmployees();

    } catch (error) {
        alert(error.message);
    }
});


// KUONYESHA WAFANYAKAZI
async function getEmployees() {
    try {
        const response = await fetch(API_URL, {
            headers: {
                "Authorization": "Bearer " + getToken()
            }
        });

        const employees = await response.json();

        if (!response.ok) {
            throw new Error(employees.message || "Imeshindikana kupata wafanyakazi");
        }

        employeesList.replaceChildren();

        if (employees.length === 0) {
            employeesList.textContent = "Bado hakuna wafanyakazi.";
            return;
        }

        employees.forEach(employee => {
            const item = document.createElement("div");

            const name = document.createElement("h3");
            name.textContent = employee.full_name;

            const email = document.createElement("p");
            email.textContent = "Email: " + employee.email;

            const role = document.createElement("p");
            role.textContent = "Nafasi: " + employee.role;

            item.append(name, email, role);

            item.style.background = "white";
            item.style.padding = "15px";
            item.style.marginBottom = "12px";
            item.style.borderRadius = "8px";

            employeesList.appendChild(item);
        });

    } catch (error) {
        employeesList.textContent = error.message;
    }
}


// KUANZA KUPAKIA ORODHA
if (getToken()) {
    getEmployees();
} else {
    employeesList.textContent = "Tafadhali ingia kwenye mfumo kwanza.";
}
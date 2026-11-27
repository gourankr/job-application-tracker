let applications = JSON.parse(localStorage.getItem("applications")) || [];

function saveApplications() {
    localStorage.setItem("applications", JSON.stringify(applications));
}

function displayApplications() {
    const list = document.getElementById("applicationList");
    list.innerHTML = "";

    applications.forEach((app, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <strong>${app.company}</strong> - ${app.role}
            <span>${app.status}</span>
            <button onclick="deleteApplication(${index})">Delete</button>
        `;

        list.appendChild(li);
    });
}

function addApplication() {
    const company = document.getElementById("company").value.trim();
    const role = document.getElementById("role").value.trim();
    const status = document.getElementById("status").value;

    if (company === "" || role === "") {
        alert("Please enter company name and job role.");
        return;
    }

    applications.push({ company, role, status });

    saveApplications();
    displayApplications();

    document.getElementById("company").value = "";
    document.getElementById("role").value = "";
}

function deleteApplication(index) {
    applications.splice(index, 1);
    saveApplications();
    displayApplications();
}

displayApplications();
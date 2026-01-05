const instructors = [
    {
        name: "Dr. Noryusliza Binti Abdullah",
        email: "yusliza@uthm.edu.my",
        faculty: "FSKTM",
        subjects: ["Fundamentals of Web Technology"]
    },
    {
        name: "Dr. Syazwani Binti Ramli",
        email: "rsyazwani@uthm.edu.my",
        faculty: "FSKTM",
        subjects: ["Human Computer Interaction"]
    },
    {
        name: "Puan Hanayanti Binti Hafit",
        email: "hana@uthm.edu.my",
        faculty: "FSKTM",
        subjects: ["Human Computer Interaction"]
    },
    {
        name: "Dr. Ezak Fadzrin Bin Ahmad Shaubari",
        email: "ezak@uthm.edu.my",
        faculty: "FSKTM",
        subjects: [
            "Creativity and Innovation",
            "Professional Ethics and Occupational"
        ]
    },
    {
        name: "Encik Azizan Bin Ismail",
        email: "azizanis@uthm.edu.my",
        faculty: "FSKTM",
        subjects: ["Creativity and Innovation"]
    },
    {
        name: "Puan Rozanawati Binti Darman",
        email: "zana@uthm.edu.my",
        faculty: "FSKTM",
        subjects: ["Professional Ethics and Occupational"]
    },
    {
        name: "Dr. Nazreena Binti Mohammed Yasin",
        email: "nazreena@uthm.edu.my",
        faculty: "PPUK",
        subjects: ["Integrity and Anti-Corruption"]
    },
    {
        name: "Encik Ku Hasnan Bin Ku Halim",
        email: "hasnan@uthm.edu.my",
        faculty: "PPUK",
        subjects: ["Integrity and Anti-Corruption"]
    },
    {
        name: "Encik Nik Kamal Bin Wan Muhammed",
        email: "kamal@uthm.edu.my",
        faculty: "PPUK",
        subjects: ["Islamic Studies"]
    },
    {
        name: "Dr. Sharifah Shazwani Binti Syed Mohamed",
        email: "sshazwani@uthm.edu.my",
        faculty: "PPUK",
        subjects: ["Islamic Studies"]
    }
];

const instructorList = document.getElementById("instructorList");
const subjectFilter = document.getElementById("subjectFilter");
const facultyFilter = document.getElementById("facultyFilter");


// ===== Populate Subject Filter =====
const subjectSet = new Set();

instructors.forEach(inst => {
    inst.subjects.forEach(sub => subjectSet.add(sub));
});

subjectSet.forEach(subject => {
    const option = document.createElement("option");
    option.value = subject;
    option.textContent = subject;
    subjectFilter.appendChild(option);
});


// ===== Display Instructors =====
function displayInstructors() {
    instructorList.innerHTML = "";

    const subjectValue = subjectFilter.value;
    const facultyValue = facultyFilter.value;

    instructors.forEach(inst => {

        const subjectMatch =
            subjectValue === "all" || inst.subjects.includes(subjectValue);

        const facultyMatch =
            facultyValue === "all" || inst.faculty === facultyValue;

        if (subjectMatch && facultyMatch) {
            const card = document.createElement("div");
            card.className = "instructor-card";

            card.innerHTML = `
                <h3>${inst.name}</h3>
                <p><strong>Email:</strong> ${inst.email}</p>
                <p><strong>Faculty:</strong> ${inst.faculty}</p>
                ${inst.subjects.map(s =>
                    `<span class="subject-tag">${s}</span>`
                ).join("")}
            `;

            instructorList.appendChild(card);
        }
    });
}

subjectFilter.addEventListener("change", displayInstructors);
facultyFilter.addEventListener("change", displayInstructors);

// Initial load
displayInstructors();

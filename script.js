// ==========================================
// STUDENT HUB - MAIN JAVASCRIPT
// ==========================================


// ==========================================
// 1. INTERNSHIP SEARCH
// ==========================================


// ==========================================
// 1. INTERNSHIP SEARCH
// ==========================================

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("input", function () {

        const searchText = searchInput.value.toLowerCase();

        // Get all internship cards, including dynamically loaded cards
        const allInternshipCards =
            document.querySelectorAll(".internship-card");

        allInternshipCards.forEach(function (card) {

            const cardText = card.textContent.toLowerCase();

            if (cardText.includes(searchText)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

}

// ==========================================
// 2. SHOW MESSAGE
// ==========================================

function showMessage(message) {
    alert(message);
}


// ==========================================
// 3. BACK TO TOP BUTTON
// ==========================================

const topButton =
    document.getElementById("topButton");

if (topButton) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            topButton.style.display = "block";
        } else {
            topButton.style.display = "none";
        }

    });

    topButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


// ==========================================
// 4. AUTOMATIC INTERNSHIP SELECTION
// ==========================================

const urlParams =
    new URLSearchParams(window.location.search);

const internshipName =
    urlParams.get("internship");

const internshipSelect =
    document.getElementById("internship");

if (internshipName && internshipSelect) {

    internshipSelect.value =
        internshipName;

}


// ==========================================
// 5. INTERNSHIP APPLICATION FORM
// ==========================================


const applicationForm =
    document.getElementById("applicationForm");

if (applicationForm) {

    applicationForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const application = {

            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            internship: document.getElementById("internship").value,
            college: document.getElementById("college").value,
            skills: document.getElementById("skills").value,
            message: document.getElementById("message").value

        };

        try {

            const response = await fetch(
                "https://student-hub-wmil.onrender.com/api/applications",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(application)
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            alert("Application submitted successfully! 🎉");

            applicationForm.reset();

        } catch (error) {

            console.error("Application error:", error);

            alert("Unable to submit application. Please try again.");

        }

    });

}

// ==========================================
// 6. INTERNSHIP DATA
// ==========================================


// ==========================================
// 6. FETCH INTERNSHIPS FROM MYSQL DATABASE
// ==========================================

let internships = [];

const dynamicInternships =
    document.getElementById("dynamicInternships");

async function loadInternships() {

    if (!dynamicInternships) return;

    try {

        const response = await fetch(
            "https://student-hub-wmil.onrender.com/api/internships"
        );

        if (!response.ok) {
            throw new Error("Unable to load internships");
        }

        const data = await response.json();

        internships = data.map(function (item) {

            return {
                id: item.internship_id,
                title: item.title,
                company: item.company,
                category: item.category || "",
                level: item.experience_level || "",
                skills: item.required_skills || "",
                description: item.description || ""
            };

        });

        dynamicInternships.innerHTML = "";

        internships.forEach(function (internship) {

            const card = document.createElement("div");
            card.className = "internship-card";

            const title = document.createElement("h2");
            title.textContent = internship.title;

            const company = document.createElement("p");
            company.textContent = "Company: " + internship.company;

            const category = document.createElement("p");
            category.textContent = "Category: " + internship.category;

            const level = document.createElement("p");
            level.textContent = "Level: " + internship.level;

            const skills = document.createElement("p");
            skills.textContent = "Skills: " + internship.skills;

            card.append(title, company, category, level, skills);

            dynamicInternships.appendChild(card);

        });

    } catch (error) {

        dynamicInternships.textContent =
            "Unable to load internships. Please try again later.";

        console.error(error);

    }

}

loadInternships();


// ==========================================
// 8. AI EXAM SEATING ARRANGEMENT
// ==========================================

const generateSeatingButton =
    document.getElementById("generateSeating");


if (generateSeatingButton) {

    generateSeatingButton.addEventListener(
        "click",
        function () {


            // Get input values

            const studentCount =
                parseInt(
                    document.getElementById(
                        "studentCount"
                    ).value
                );


            const classroomCount =
                parseInt(
                    document.getElementById(
                        "classroomCount"
                    ).value
                );


            const seatsPerClassroom =
                parseInt(
                    document.getElementById(
                        "seatsPerClassroom"
                    ).value
                );


            const startingRoll =
                parseInt(
                    document.getElementById(
                        "startingRoll"
                    ).value
                );


            const seatingResult =
                document.getElementById(
                    "seatingResult"
                );


            // Validate input

            if (
                !studentCount ||
                !classroomCount ||
                !seatsPerClassroom ||
                !startingRoll
            ) {

                seatingResult.innerHTML =
                    "<p>Please enter all the details.</p>";

                return;
            }


            // Calculate total seats

            const totalSeats =
                classroomCount *
                seatsPerClassroom;


            // Check classroom capacity

            if (totalSeats < studentCount) {

                seatingResult.innerHTML =
                    "<p>Not enough seats available for all students.</p>";

                return;
            }


            // Create student roll numbers

            const students = [];


            for (
                let i = 0;
                i < studentCount;
                i++
            ) {

                students.push(
                    startingRoll + i
                );

            }


            // Create classrooms

            const classrooms = [];


            for (
                let i = 0;
                i < classroomCount;
                i++
            ) {

                classrooms.push([]);

            }


            // Round-robin distribution

            students.forEach(
                function (student, index) {

                    const classroomIndex =
                        index % classroomCount;


                    classrooms[
                        classroomIndex
                    ].push(student);

                }
            );


            // Generate result

            let output = `

                <h3>
                    Generated Seating Arrangement
                </h3>

            `;


            classrooms.forEach(
                function (classroom, index) {

                    output += `

                        <div class="seating-room">

                            <h2>
                                Classroom ${index + 1}
                            </h2>

                            <div class="seat-grid">

                    `;


                    // Create seats

                    for (
                        let seatIndex = 0;
                        seatIndex < seatsPerClassroom;
                        seatIndex++
                    ) {


                        if (
                            seatIndex <
                            classroom.length
                        ) {

                            output += `

                                <div class="seat">

                                    Seat ${seatIndex + 1}
                                    <br>

                                    Roll ${
                                        classroom[
                                            seatIndex
                                        ]
                                    }

                                </div>

                            `;

                        } else {

                            output += `

                                <div class="seat empty">

                                    Seat ${seatIndex + 1}
                                    <br>

                                    Empty

                                </div>

                            `;

                        }

                    }


                    output += `

                            </div>

                        </div>

                    `;

                }
            );


            // Show result

            seatingResult.innerHTML =
                output;

        }
    );

}
// AI Internship Recommendation
const recommendButton = document.getElementById("recommendInternship");

if (recommendButton) {

    recommendButton.addEventListener("click", function () {

        const skillsInput = document
            .getElementById("studentSkills")
            .value
            .toLowerCase();

        const interest =
            document.getElementById("studentInterest").value;

        const level =
            document.getElementById("studentLevel").value;

        const result =
            document.getElementById("recommendationResult");

        if (!skillsInput || !interest || !level) {

            result.innerHTML = `
                <div class="recommendation-card">
                    <h3>⚠️ Missing Information</h3>
                    <p>Please fill in all the details.</p>
                </div>
            `;

            return;
        }

        const studentSkills = skillsInput
            .split(",")
            .map(skill => skill.trim())
            .filter(skill => skill !== "");

        let bestMatch = null;
        let highestScore = 0;

        internships.forEach(function (internship) {

            let score = 0;

            const internshipSkills =
                internship.skills.toLowerCase();

            // Field match
            if (internship.category === interest) {
                score += 3;
            }

            // Experience level match
            if (internship.level === level) {
                score += 2;
            }

            // Skill match
            studentSkills.forEach(function (skill) {

                if (internshipSkills.includes(skill)) {
                    score += 2;
                }

            });

            if (score > highestScore) {
                highestScore = score;
                bestMatch = internship;
            }

        });

        if (bestMatch && highestScore > 0) {

            result.innerHTML = `
                <div class="recommendation-card">

                    <h3>🎯 Recommended Internship</h3>

                    <h2>${bestMatch.title}</h2>

                    <p>
                        <strong>Category:</strong>
                        ${bestMatch.category}
                    </p>

                    <p>
                        <strong>Level:</strong>
                        ${bestMatch.level}
                    </p>

                    <p>
                        <strong>Mode:</strong>
                        ${bestMatch.mode}
                    </p>

                    <p>
                        <strong>Skills:</strong>
                        ${bestMatch.skills}
                    </p>

                    <p>
                        <strong>Why this matches:</strong>
                        Your skills and preferences match
                        this internship.
                    </p>

                </div>
            `;

        } else {

            result.innerHTML = `
                <div class="recommendation-card">

                    <h3>🔍 No Match Found</h3>

                    <p>
                        We could not find a suitable internship
                        from the available opportunities.
                    </p>

                    <p>
                        Try entering a different skill or field.
                    </p>

                </div>
            `;

        }

    });

}
// AI Skill Gap Analyzer

const analyzeSkillsButton =
    document.getElementById("analyzeSkills");

if (analyzeSkillsButton) {

    analyzeSkillsButton.addEventListener("click", function () {

        const currentSkills =
            document.getElementById("currentSkills")
                .value
                .toLowerCase();

        const targetRole =
            document.getElementById("targetRole").value;

        const result =
            document.getElementById("skillGapResult");

        if (!currentSkills || !targetRole) {

            result.innerHTML = `
                <div class="skill-gap-result">
                    <h3>⚠️ Missing Information</h3>
                    <p>Please enter your skills and select a target role.</p>
                </div>
            `;

            return;
        }

        const skillDatabase = {

            "Frontend Developer": [
                "HTML",
                "CSS",
                "JavaScript",
                "Git"
            ],

            "Java Developer": [
                "Java",
                "OOP",
                "SQL",
                "Git"
            ],

            "AI/ML Engineer": [
                "Python",
                "Machine Learning",
                "Pandas",
                "NumPy"
            ],

            "Cloud Engineer": [
                "Cloud",
                "Linux",
                "Networking",
                "Git"
            ]

        };

        const requiredSkills = skillDatabase[targetRole];

        const studentSkills = currentSkills
            .split(",")
            .map(skill => skill.trim());

        const missingSkills = requiredSkills.filter(function (skill) {

            return !studentSkills.some(function (studentSkill) {

                return skill.toLowerCase()
                    .includes(studentSkill) ||
                    studentSkill.includes(skill.toLowerCase());

            });

        });

        if (missingSkills.length === 0) {

            result.innerHTML = `
                <div class="skill-gap-result">
                    <h3>🎉 Great Job!</h3>
                    <p>
                        You have the main skills required
                        for a ${targetRole}.
                    </p>
                </div>
            `;

        } else {

            result.innerHTML = `
                <div class="skill-gap-result">

                    <h3>📚 Skills You Should Learn</h3>

                    <p>
                        For a <strong>${targetRole}</strong>,
                        consider learning:
                    </p>

                    <ul>
                        ${missingSkills.map(function (skill) {
                            return `<li>${skill}</li>`;
                        }).join("")}
                    </ul>

                </div>
            `;

        }

    });

}
// ==========================================
// SAVE STUDENT SKILLS TO DATABASE
// ==========================================

const saveSkillButton = document.getElementById("saveSkill");

if (saveSkillButton) {

    saveSkillButton.addEventListener("click", async function () {

        const skillInput = document.getElementById("newSkill");
        const skillName = skillInput.value.trim();

        if (!skillName) {
            alert("Please enter a skill.");
            return;
        }

        const userId = 1; // Temporary test user ID

        try {

            const response = await fetch("https://student-hub-wmil.onrender.com/api/skills", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    user_id: userId,
                    skill_name: skillName
                })
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message);
            }

            alert("Skill saved successfully!");
            skillInput.value = "";

        } catch (error) {

            console.error("Skill error:", error);
            alert("Unable to save skill. Please try again.");

        }

    });

}
// ==========================================
// DISPLAY SAVED STUDENT SKILLS
// ==========================================

const savedSkills = document.getElementById("savedSkills");

async function loadSavedSkills() {

    if (!savedSkills) return;

    const userId = 1;

    try {

        const response = await fetch(
            "https://student-hub-wmil.onrender.com/api/skills/" + userId
        );

        if (!response.ok) {
            throw new Error("Unable to load skills");
        }

        const skills = await response.json();

        savedSkills.innerHTML = "<h3>My Saved Skills</h3>";

        if (skills.length === 0) {
            savedSkills.innerHTML += "<p>No skills added yet.</p>";
            return;
        }

       skills.forEach(function (skill) {

    const skillRow = document.createElement("div");

    const skillName = document.createElement("span");
    skillName.textContent = "✓ " + skill.skill_name + " ";

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", async function () {

        const confirmDelete = confirm(
            "Are you sure you want to delete this skill?"
        );

        if (!confirmDelete) return;

        try {

            const response = await fetch(
                "https://student-hub-wmil.onrender.com/api/skills/" + skill.skill_id,
                { method: "DELETE" }
            );

            if (!response.ok) {
                throw new Error("Unable to delete skill");
            }

            alert("Skill deleted successfully!");

            loadSavedSkills();

        } catch (error) {

            console.error(error);
            alert("Unable to delete skill.");

        }

    });

    skillRow.append(skillName, deleteButton);
    savedSkills.appendChild(skillRow);

});

    } catch (error) {

        console.error("Loading skills error:", error);

        savedSkills.textContent = "Unable to load saved skills.";

    }

}

loadSavedSkills();
// ==========================================
// LOAD SAVED SKILLS INTO SKILL GAP ANALYZER
// ==========================================

const loadMySkillsButton =
    document.getElementById("loadMySkills");

if (loadMySkillsButton) {

    loadMySkillsButton.addEventListener("click", async function () {

        const userId = 1;

        try {

            const response = await fetch(
                "https://student-hub-wmil.onrender.com/api/skills/" + userId
            );

            if (!response.ok) {
                throw new Error("Unable to fetch skills");
            }

            const skills = await response.json();

            const currentSkillsInput =
                document.getElementById("currentSkills");

            currentSkillsInput.value = skills
                .map(function (skill) {
                    return skill.skill_name;
                })
                .join(", ");

            alert("Your saved skills have been loaded!");

        } catch (error) {

            console.error(error);
            alert("Unable to load your saved skills.");

        }

    });

}
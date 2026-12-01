// Add Subject

function addSubject() {

    const subjects = document.getElementById("subjects");

    const newSubject = document.createElement("div");

    newSubject.className = "subject";

    newSubject.innerHTML = `
        <input type="number" placeholder="Grade Point" class="grade">
        <input type="number" placeholder="Credits" class="credit">
    `;

    subjects.appendChild(newSubject);

}


// Calculate CGPA

function calculateCGPA() {

    const grades = document.querySelectorAll(".grade");

    const credits = document.querySelectorAll(".credit");

    let totalPoints = 0;
    let totalCredits = 0;

    for (let i = 0; i < grades.length; i++) {

        const grade = Number(grades[i].value);
        const credit = Number(credits[i].value);

        if (
            grades[i].value === "" ||
            credits[i].value === "" ||
            grade < 0 || grade > 10 ||
            credit <= 0
        ) {
            alert("Please enter valid grades and credits.");
            return;
        }

        totalPoints += grade * credit;
        totalCredits += credit;

    }

    const cgpa = totalPoints / totalCredits;

    document.getElementById("result").innerText =
        "Your CGPA: " + cgpa.toFixed(2);

}
// Attendance Calculator

function calculateAttendance() {

    const total = Number(
        document.getElementById("totalClasses").value
    );

    const attended = Number(
        document.getElementById("attendedClasses").value
    );

    const target = Number(
        document.getElementById("targetAttendance").value
    );

    if (
        !Number.isInteger(total) ||
        !Number.isInteger(attended) ||
        total <= 0 ||
        attended < 0 ||
        attended > total ||
        target <= 0 ||
        target > 100
    ) {
        alert("Please enter valid values!");
        return;
    }

    // Calculate Percentage

    const percentage = (attended / total) * 100;

    document.getElementById("attendanceResult").innerText =
        "Your Attendance: " + percentage.toFixed(2) + "%";

    // Calculate Classes Needed

    const targetDecimal = target / 100;

    const needed = Math.max(
        0,
        Math.ceil(
            (targetDecimal * total - attended) /
            (1 - targetDecimal)
        )
    );

    if (percentage >= target) {

        document.getElementById("classesNeeded").innerText =
            "Great! You have reached your target.";

    } else {

        document.getElementById("classesNeeded").innerText =
            "Attend next " + needed +
            " classes continuously to reach " + target + "%.";

    }

}
function saveNote() {
    let title = document.getElementById("noteTitle").value;
    let content = document.getElementById("noteContent").value;

    if (title === "" || content === "") {
        alert("Please enter title and notes!");
        return;
    }

    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    notes.push({
        title: title,
        content: content
    });

    localStorage.setItem("notes", JSON.stringify(notes));

    document.getElementById("noteTitle").value = "";
    document.getElementById("noteContent").value = "";

    displayNotes();
}

function displayNotes() {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    let output = "";

    notes.forEach((note, index) => {
        output += `
            <div class="note-card">
                <h3>${note.title}</h3>
                <p>${note.content}</p>
                <button onclick="deleteNote(${index})">Delete</button>
            </div>
        `;
    });

    document.getElementById("notesList").innerHTML = output;
}

function deleteNote(index) {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    notes.splice(index, 1);

    localStorage.setItem("notes", JSON.stringify(notes));

    displayNotes();
}

displayNotes();let studyTasks = JSON.parse(
    localStorage.getItem("studyTasks")
) || [];

const addTaskBtn = document.getElementById("addTaskBtn");

function displayTasks() {

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    studyTasks.forEach((item, index) => {

        const card = document.createElement("div");
        card.className = "task-card";

        const title = document.createElement("h3");
        title.textContent = item.subject;

        const description = document.createElement("p");
        description.textContent = item.task;

        const date = document.createElement("p");
        date.textContent = "📅 " + item.date;

        const time = document.createElement("p");
        time.textContent = "⏰ " + item.time;

        const status = document.createElement("p");
        status.textContent = item.completed
            ? "✅ Completed"
            : "⏳ Pending";

        const completeBtn = document.createElement("button");

        completeBtn.textContent = item.completed
            ? "Undo"
            : "Mark Completed";

        completeBtn.addEventListener("click", function() {

            studyTasks[index].completed =
                !studyTasks[index].completed;

            saveTasks();

        });

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function() {

            studyTasks.splice(index, 1);

            saveTasks();

        });

        card.append(
            title,
            description,
            date,
            time,
            status,
            completeBtn,
            deleteBtn
        );

        taskList.appendChild(card);

    });

}

function saveTasks() {

    localStorage.setItem(
        "studyTasks",
        JSON.stringify(studyTasks)
    );

    displayTasks();

}

addTaskBtn.addEventListener("click", function() {

    const subject = document.getElementById("subject").value.trim();

    const task = document.getElementById("task").value.trim();

    const date = document.getElementById("studyDate").value;

    const time = document.getElementById("studyTime").value;

    if (!subject || !task || !date || !time) {

        alert("Please fill all fields!");

        return;

    }

    studyTasks.push({

        subject: subject,
        task: task,
        date: date,
        time: time,
        completed: false

    });

    saveTasks();

    document.getElementById("subject").value = "";
    document.getElementById("task").value = "";
    document.getElementById("studyDate").value = "";
    document.getElementById("studyTime").value = "";

});

displayTasks();
// PROFESSIONAL RESUME BUILDER

function generateResume() {
    const getValue = (id) =>
        document.getElementById(id).value.trim();

    const fullName = getValue("fullName");
    const email = getValue("email");
    const phone = getValue("phone");
    const address = getValue("address");

    const objective = getValue("objective");
    const degree = getValue("degree");
    const college = getValue("college");
    const year = getValue("year");
    const cgpa = getValue("cgpa");

    const skills = getValue("skills");
    const projects = getValue("projects");
    const experience = getValue("experience");

    if (!fullName || !email || !phone) {
        alert("Please enter your Name, Email and Phone Number!");
        return;
    }

    const preview = document.getElementById("resumePreview");
    preview.innerHTML = "";

    const resume = document.createElement("div");
    resume.className = "professional-resume";

    function createElement(tag, className, text) {
        const element = document.createElement(tag);
        element.className = className;
        element.textContent = text;
        return element;
    }

    const header = document.createElement("div");
    header.className = "resume-header";

    header.appendChild(
        createElement("h1", "resume-name", fullName)
    );

    header.appendChild(
        createElement("p", "resume-contact",
            `${email}  |  ${phone}  |  ${address}`)
    );

    resume.appendChild(header);

    function addSection(title, content) {
        if (!content) return;

        const section = document.createElement("div");
        section.className = "resume-section";

        section.appendChild(
            createElement("h2", "resume-heading", title)
        );

        section.appendChild(
            createElement("p", "resume-text", content)
        );

        resume.appendChild(section);
    }

    addSection("CAREER OBJECTIVE", objective);

    addSection(
        "EDUCATION",
        `${degree}\n${college}\nYear of Passing: ${year}\nCGPA: ${cgpa}`
    );

    addSection("TECHNICAL SKILLS", skills);
    addSection("PROJECTS", projects);
    addSection("EXPERIENCE", experience);

    preview.appendChild(resume);

    const printButton = document.createElement("button");
    printButton.textContent = "Download / Save Resume as PDF";
    printButton.className = "resume-download-btn";

    printButton.onclick = function () {
        window.print();
    };

    preview.appendChild(printButton);
}
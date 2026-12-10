// ==================================
// 1. MOBILE NAVIGATION
// ==================================

const menuBtn = document.querySelector("#menu-btn");
const nav = document.querySelector("#main-nav");

menuBtn.addEventListener("click", function () {

    nav.classList.toggle("open");

    menuBtn.setAttribute(
        "aria-expanded",
        nav.classList.contains("open")
    );

});


// ==================================
// 2. PROJECT DATA
// ==================================

const projects = [

    {
        title: "PlaceReady",

        description: "A career preparation platform designed to help students practise coding, SQL, aptitude and communication.",

        tags: ["HTML/CSS","JavaScript"],

        link: "https://github.com/nethrashree-code/PlaceReady"
    },

    {
        title: "SmartStudyBuddy",

        description: "A student productivity website to manage daily tasks, track study progress, save notes, use a focus timer and practise programming quizzes.",

        tags: ["HTML/CSS", "JavaScript"],

        link: "https://github.com/nethrashree-code/SmartStudyBuddy"
    },

    {
        title: "Personal Portfolio",

        description: "A personal portfolio website showcasing my skills, projects and learning journey.",

        tags: ["HTML/CSS","JavaScript"],

        link: "https://github.com/nethrashree-code/PersonalPortfolio"
    },

    {
        title: "CyberShield",

        description: "Created the initial CyberShield website structure using HTML and CSS, focusing on cybersecurity awareness and online safety.",

        tags: ["HTML/CSS"],

        link: "https://github.com/nethrashree-code/CyberShield"
    }

];


// ==================================
// 3. SELECT PROJECT CONTAINER
// ==================================

const projectContainer = document.querySelector("#project-grid");


// ==================================
// 4. DISPLAY PROJECT CARDS
// ==================================

function renderProjects(projectList) {

    projectContainer.innerHTML = "";

    projectList.forEach(function (project, index) {

        const card = document.createElement("div");

        card.classList.add("project-card");

        card.innerHTML = `

            <p class="project-number">
                PROJECT ${String(index + 1).padStart(2, "0")}
            </p>

            <h3>${project.title}</h3>

            <p>${project.description}</p>

            <div class="project-tech">
                ${project.tags.map(tag => `<span>${tag}</span>`).join(" ")}
            </div>

            <a href="${project.link}"
               target="_blank"
               rel="noopener noreferrer"
               class="project-link">
               VIEW ON GITHUB ↗
            </a>

        `;

        projectContainer.appendChild(card);

    });

}


// ==================================
// 5. PROJECT FILTERS
// ==================================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedFilter = button.dataset.filter;

        let filteredProjects;

        if (selectedFilter === "All") {

            filteredProjects = projects;

        } else {

            filteredProjects = projects.filter(function (project) {

                return project.tags.includes(selectedFilter);

            });

        }

        renderProjects(filteredProjects);

        // Highlight active filter

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

    });

});


// ==================================
// 6. SHOW ALL PROJECTS INITIALLY
// ==================================

renderProjects(projects);
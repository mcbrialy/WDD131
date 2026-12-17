const projects = [
    {
        name: "Cozy Kaleidoscope Throw",
        author: "Unknown",
        type: "Granny Square",
        status: "In Progress",
        favorite: false,
        favorite_button: "♡",
        imgSrc: "images/kaleidoscope-throw.jpg",
        imgAlt: "Image of kaleidoscope throw blanket"
    },
    {
        name: "Alice Bunny",
        author: "Unknown",
        type: "Amigurumi",
        status: "In Progress",
        favorite: true,
        favorite_button: "🤍",
        imgSrc: "images/alice-bunny.jpg",
        imgAlt: "image of crocheted bunny"
    },
    {
        name: "Tunisian Pillow",
        author: "Unknown",
        type: "Tunisian",
        status: "In Progress",
        favorite: true,
        favorite_button: "🤍",
        imgSrc: "images/tunisian-pillow.jpg",
        imgAlt: "image of woman holding crocheted pillow"
    }
]

const body = document.querySelector("#project-list");

function favoriteIcon(project) {
    return project.favorite ? "\u{1F90D}" : "\u2661";
}
projects.forEach((project, index) => {

    // Code for going through each project and creating content for that project
    let projectSummary = `
        <article class="project-card" data-project-index="${index}">
            <div class="project-image">
                <img src="${project.imgSrc}" alt="${project.imgAlt}">
                <p><strong>Status:</strong> ${project.status}</p>
                <button class="favorite-button">${favoriteIcon(project)}</button>
            </div>
            <div class="project-details">
                <h2>${project.name}</h2>
                <p>by ${project.author}</p>
                <div class="project-type">
                    <span>${project.type}</span>
                </div>
                <button class="complete-button">Mark Complete</button>
            </div>
        </article>
    `;
    body.innerHTML += projectSummary;
});

function displayFilteredProjects() {
    const searchText = document.querySelector("#search").value.toLowerCase();
    const selectedType = document.querySelector("#selected_project").value;
    const selectedStatus = document.querySelector("#project-status").value;

    const filteredProjects = projects.filter(project => {
        const matchesName = project.name.toLowerCase().includes(searchText);
        const matchesType = selectedType === "All Types" ||
            project.type === selectedType;
        let matchesStatus;

        if (selectedStatus === "All Projects") {
            matchesStatus = true;
        } else if (selectedStatus === "Favorite") {
            matchesStatus = project.favorite;
        } else {
            matchesStatus = project.status === selectedStatus;
        }

        return matchesName && matchesType && matchesStatus;
    });

    displayResults(filteredProjects);
}

// Filter when the user clicks Search or changes the crochet type.
document.querySelector("#searchButton").addEventListener("click", displayFilteredProjects);
document.querySelector("#selected_project").addEventListener("change", displayFilteredProjects);
document.querySelector("#project-status").addEventListener("change", displayFilteredProjects);

function displayResults(projectsToDisplay) {
    body.innerHTML = "";

    projectsToDisplay.forEach(project => {
        body.innerHTML += `
            <article class="project-card" data-project-index="${projects.indexOf(project)}">
                <div class="project-image">
                    <img src="${project.imgSrc}" alt="${project.imgAlt}">
                    <p><strong>Status:</strong> ${project.status}</p>
                    <button class="favorite-button">${favoriteIcon(project)}</button>
                </div>
                <div class="project-details">
                    <h2>${project.name}</h2>
                    <p>${project.author}</p>
                    <div class="project-type">
                        <span>${project.type}</span>
                    </div>
                    <button class="complete-button">Mark Complete</button>
                </div>
            </article>
        `;
    });
};

document.querySelector('#project-list').addEventListener("click", event => {
    if (event.target.classList.contains("favorite-button")) {
        if (event.target.textContent === "♡") {
            event.target.textContent = "🤍";
        } else {
            event.target.textContent = "♡";
        }
    }
});

document.querySelector("#project-list").addEventListener("click", event => {
    if (event.target.classList.contains("favorite-button")) {
        const card = event.target.closest(".project-card");
        const projectIndex = card.dataset.projectIndex;

        projects[projectIndex].favorite = !projects[projectIndex].favorite;
        updateProjectCounts();
        displayFilteredProjects();
    }

    if (event.target.classList.contains("complete-button")) {
        const card = event.target.closest(".project-card");
        const projectIndex = card.dataset.projectIndex;

        projects[projectIndex].status = "Completed";
        updateProjectCounts();
        displayFilteredProjects();
    }
});

function updateProjectCounts() {
    const total = projects.length;

    const favoriteProjects = projects.filter(project =>
        project.favorite
    ).length;
    const completed = projects.filter(project =>
        project.status === "Completed"
    ).length;
    document.querySelector("#total-projects").textContent = total;
    document.querySelector("#favorite-projects").textContent = favoriteProjects;
    document.querySelector("#completed-projects").textContent = completed;
}
updateProjectCounts();

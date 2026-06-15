import arr, { saveState } from "./state.js";
function buildProjectButton(trimmedName){
    const projectCreated = document.createElement("button");
    projectCreated.type = "button";
    projectCreated.dataset.project = trimmedName;
    projectCreated.innerHTML = `
        <span class="projectName">${trimmedName}</span>
        <span class="deleteProject">×</span>
    `;
    return projectCreated;
}
export function renderProjects(){
    const nav = document.querySelector("#navi");
    Object.keys(arr).forEach(project => {
        if (project === "Default" || project === "All") return;
        if (nav.querySelector(`[data-project="${project}"]`)) return;
        nav.appendChild(buildProjectButton(project));
    });
}
export function addProject(){
    const addProject = document.querySelector("#addProject");
    addProject.addEventListener("click",()=>{
        const form= document.createElement("div");
        form.insertAdjacentHTML("beforeend", `
        <form id="projectForm" action="#" method="get">
            <input type="text" id="newProject" required placeholder="Name the Project">
            <button id="submitProject" type="submit">Add</button>
        </form>
    `);
        const nav = document.querySelector("#navi");
        nav.appendChild(form);
        const myForm=form.querySelector("#projectForm");
        const projectName = myForm.querySelector("#newProject");
        myForm.addEventListener("submit", (event)=>{
            event.preventDefault();
            const trimmedName = projectName.value.trim();
            if (!trimmedName) return;
            nav.removeChild(form);
            nav.appendChild(buildProjectButton(trimmedName));
            arr[trimmedName]=[];
            saveState();
        });
    });
}

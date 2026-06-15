import { addToDo, initState, saveState } from "./state.js";
import arr from "./state.js";
import loadHome from "./home.js";
import "./styles.css";
import { addProject, renderProjects } from "./project.js";
export let currNavClass="Default";
export let sortBy = "none";
initState();
renderProjects();
loadHome();
addProject();
const nav = document.querySelector("#navi");
const content = document.querySelector("#content");
const sortSelect = document.querySelector("#sortBy");
sortSelect?.addEventListener("change", (event) => {
  sortBy = event.target.value;
  loadHome();
});
content.addEventListener("click", (event)=>{
    if(event.target.closest("#addTask")){
        addToDo();
        return;
    }
    if (event.target.closest(".deleteTodo")) {
        const itemEl = event.target.closest(".item");
        const index = Number(itemEl.dataset.index);
        const project = itemEl.dataset.project || currNavClass;
        if (!project || project === "All") return;
        arr[project].splice(index, 1);
        saveState();
        loadHome();
    }
});
nav.addEventListener("click", (event) => {
    const deleteBtn = event.target.closest(".deleteProject");
    if (deleteBtn) {
        const projectBtn = deleteBtn.closest("button");
        const projectKey = projectBtn.dataset.project;
        if (projectKey === "Default" || projectKey === "All") return;
        delete arr[projectKey];
        projectBtn.remove();
        if (currNavClass === projectKey) {
            currNavClass = "Default";
            document.querySelector('[data-project="Default"]').classList.add("current");
        }
        saveState();
        loadHome();
        return;
    }
    const curNav = event.target.closest("button[data-project]");
    if (!curNav) return;
    document.querySelector(".current")?.classList.remove("current");
    curNav.classList.add("current");
    currNavClass = curNav.dataset.project;
    loadHome();
});
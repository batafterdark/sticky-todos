const STORAGE_KEY = "stickyTodos";
const arr = {
    Default: []
};
export default arr;
import loadHome from "./home";
import { currNavClass } from "./index.js";
export class Todo {
    constructor(title, description, dueDate, priority){
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
    }
}
function hydrateTodo(raw){
    return new Todo(raw.title || "", raw.description || "", raw.dueDate || "", raw.priority || "");
}
export function createTodo(title, description, dueDate, priority){
    return new Todo(title, description, dueDate, priority);
}
function persistState(){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
}
export function initState(){
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try{
        const stored = JSON.parse(raw);
        if (stored && typeof stored === "object"){
            Object.keys(arr).forEach(key => delete arr[key]);
            Object.entries(stored).forEach(([key, value]) => {
                arr[key] = Array.isArray(value) ? value.map(hydrateTodo) : [];
            });
        }
    } catch {
    }
    if (!arr.Default) arr.Default = [];
}
export function addToDo(){
    if(document.querySelector("#newDiv")){
        return;
    }
    const items = document.querySelector("#items");
    const newItem = document.createElement("div");
    newItem.id="todoForm";
    items.insertBefore(newItem, items.lastElementChild);
    newItem.insertAdjacentHTML("beforeend",`
        <form id="newDiv" action="#" method="get">
            <input type="text" placeholder="title" id="title" name="title" required>
            <input type="text" placeholder="description" id="description" name="description">
            <input type="date" name="date" id= "date" required>
            <div id="radio">
                <input type="radio" name="priority" id="low" value="Low" required>
                <label for="low">Low</label>
                <input type="radio" name="priority" id="medium" value="Medium">
                <label for="medium">Medium</label>
                <input type="radio" name="priority" id="high" value="High">
                <label for="high">High</label>
                </div>
            <button id="submitForm" type="submit">Add</button>
        </form>
    `);
    const form = newItem.querySelector("#newDiv");
    form.addEventListener("submit", function(event) {
        event.preventDefault();
        const obj = createTodo(
            form.querySelector("#title").value,
            form.querySelector("#description").value,
            form.querySelector("#date").value,
            form.querySelector("input[name='priority']:checked")?.value || ""
        );
        let targetProject = currNavClass;
        if (!targetProject || targetProject === "All") {
            targetProject = "Default";
        }
        if (!arr[targetProject]) arr[targetProject] = [];
        arr[targetProject].push(obj);
        persistState();
        loadHome();
    });
}
export function saveState(){
    persistState();
}

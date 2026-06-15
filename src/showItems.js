import arr from "./state.js";
import { currNavClass, sortBy } from "./index.js";
function sortItems(items){
  if(sortBy === "dueDate"){
    return [...items].sort((a,b) => a.dueDate.localeCompare(b.dueDate));
  }
  if(sortBy === "priority"){
    const order = { High: 0, Medium: 1, Low: 2 };
    return [...items].sort((a,b) => (order[a.priority] || 3) - (order[b.priority] || 3));
  }
  return [...items];
}
export default function showItems() {
    if(currNavClass === "All"){
        let count = 0;
        let htmlItems = "";
        const allItems = Object.entries(arr).flatMap(([project, items]) =>
            items.map((item, index) => ({ item, project, index }))
        );
        const sorted = sortItems(allItems);
        sorted.forEach(({ item, project, index }) => {
            htmlItems += `
                <div class="item ${item.priority}" data-index="${index}" data-project="${project}">
                    <button class="deleteTodo" type="button">×</button>
                    <span class="projectTag">${project}</span>
                    <p class="itemHeading">${item.title}</p>
                    <div class="meta"><time>${item.dueDate}</time><span>${item.priority}</span></div>
                    <p>${item.description}</p>
                </div>
            `;
            count++;
        });
        if(count === 0){
            return `<div id="isTasks"><p>No Items to show, Why don't you add some</p></div>`;
        }
        return `<div id="isTasks"><p>There are ${count} tasks to do</p></div><div id="items">${htmlItems}<button id="addTask">+</button></div>`;
    }
    const myArray = sortItems(arr[currNavClass] || []);
    let htmlItems = "";
    for (let i = 0; i < myArray.length; i++) {
        htmlItems += `
            <div class="item ${myArray[i].priority}" data-index="${i}" data-project="${currNavClass}">
                <button class="deleteTodo" type="button">×</button>
                <p class="itemHeading">${myArray[i].title}</p>
                <div class="meta"><time>${myArray[i].dueDate}</time><span>${myArray[i].priority}</span></div>
                <p>${myArray[i].description}</p>
            </div>
        `;
    }
    return `
        <div id="isTasks">
            <p>There are ${myArray.length} tasks to do</p>
        </div>
        <div id="items">${htmlItems}<button id="addTask">+</button></div>
    `;
}
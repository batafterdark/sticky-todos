import showItems from "./showItems.js";
export default function loadHome() {
    const content = document.querySelector('#content');
    content.innerHTML = "";
    content.insertAdjacentHTML('beforeend', showItems());
}
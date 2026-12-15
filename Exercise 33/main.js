
function changeContent() {

    const heading = document.querySelector("#heading");
    const paragraph = document.querySelector("#paragraph");
    const content = document.querySelector("#content");

    heading.textContent = "Hello JavaScript!";

    paragraph.textContent = "The paragraph has been changed.";

    content.innerHTML = "<h2>New HTML Content</h2><p>JavaScript is amazing!</p>";

}

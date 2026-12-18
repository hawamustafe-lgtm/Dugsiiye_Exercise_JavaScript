
//   function changeImage() {

//     const image = document.querySelector('#image1');

//     // const url = prompt("Please enter your image url")

//     image.setAttribute('src', 'https://images.unsplash.com/photo-1429087969512-1e85aab2683d?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')

//     // element.style.
//     image.style.border = '2px solid red';
//     image.style.padding = "10px";
//     // background-color

//     image.style.backgroundColor = '#7c0fe8';

// }
// function changeContentStyle() {

//     const header = document.querySelector('h1');
//     const text = document.querySelector(".text");

//     // font-size
//     header.style.color = "skyblue";
//     text.style.padding = "20px";
//     text.style.border = "1px solid black";
//     text.style.fontSize = "30px";
// }

// function setLightMode() {

//     document.body.style.backgroundColor = "white";
//     document.body.style.color = "black";

// }

// function setDarkMode() {

//     document.body.style.backgroundColor = "black";
//     document.body.style.color = "white";

// }



function changeImage() {

    const image = document.querySelector('#image1');

    const url = prompt("Enter new image URL:");

    const borderColor = prompt("Enter border color:");

    const width = prompt("Enter image width in pixels:");

    const height = prompt("Enter image height in pixels:");

    const radius = prompt("Enter border radius in pixels:");

    image.setAttribute('src', url);

    image.style.border = `2px solid ${borderColor}`;
    image.style.width = width + "px";
    image.style.height = height + "px";
    image.style.borderRadius = radius + "px";

}

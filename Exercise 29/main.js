// async function fetchData() {

//     console.log("Start fetching data");

//     const response = await fetch('data.json');

//     const data = await response.json();

//     console.log("Response:", data);

// }

// fetchData();


async function fetchData() {

    console.log("Start fetching data");

    const response = await fetch('data.json');

    const data = await response.json();

    console.log("Response:", data);

    console.log("Name:", data.name);
    console.log("City:", data.city);

}

fetchData();

console.log("Other code is running");

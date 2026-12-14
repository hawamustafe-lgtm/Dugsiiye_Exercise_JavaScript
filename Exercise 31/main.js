// async function fetchData() {
//     try {
//         console.log("Start fetching data...");
// // get method
//         const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');

//         if (!response.ok) {
//             throw new Error(`HTTP error! Status: ${response.status}`);
//         }

//         const data = await response.json();
//         console.log("Response data:", data);
//     } catch (error) {
//         console.error("Error fetching data:", error);
//     }
// }

// fetchData();
// async function postData() {
//     try {
//         const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json'
//             },
//             body: JSON.stringify({
//                 title: 'foo',
//                 body: 'bar',
//                 userId: 1
//             })
//         });

//         if (!response.ok) {
//             throw new Error(`HTTP error! Status: ${response.status}`);
//         }

//         const data = await response.json();
//         console.log("Posted data:", data);
//     } catch (error) {
//         console.error("Error posting data:", error);
//     }
// }

// postData();


async function fetchUsers() {

    try {

        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        const data = await response.json();

        console.log("Users:", data);

    } catch (error) {

        console.log("Error:", error);

    }

}

fetchUsers();



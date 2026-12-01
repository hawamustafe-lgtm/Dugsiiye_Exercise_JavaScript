const students = [
    {
        name: "Ali",
        age: 30,
        city: "Wonderland"
    },

    {
        name: "Charlie",
        age: 35,
        city: "Sweden"
    },

    {
        name: "Ahmed",
        age: 25,
        city: "Norway"
    }
];

students.forEach(student => {
    console.log(`name: ${student.name}`);
    console.log(`age: ${student.age}`);
    console.log(`city: ${student.city}`);
    console.log("---");
});
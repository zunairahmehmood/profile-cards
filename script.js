let students = [
    {
        name: "Zunaira Mehmood",
        age: 17,
        email: "zunairamehmood14@gmail.com",
        course: "Web Development",
        image: "images/profile111.jpg"
    },
    {
        name: "Syeda Maham Amjad",
        age: 22,
        email: "syedamaham@gmail.com",
        course: "Cyber Security",
        image: "images/maham.jpeg"
    },
    {
        name: "Dua Shakir",
        age: 21,
        email: "duashakir@gmail.com",
        course: "Machine Learning",
        image: "images/dua.jpeg"
    },
    {
        name: "Fiza Ahmed",
        age: 17,
        email: "fizaahmed@gmail.com",
        course: "Graphic Design",
        image: "images/fiza.jpeg"
    },
    {
        name: "Rimsha Shahid",
        age: 20,
        email: "rimshashahid@gmail.com",
        course: "UI/UX Design",
        image: "images/rimsha.jpg"
    },
    {
        name: "Bushra Khan",
        age: 20,
        email: "bushrakhan@gmail.com",
        course: "Cloud Computing",
        image: "images/bushra.jpeg"
    },
    {
        name: "Syeda Atika Faisal",
        age: 22,
        email: "atiqa@gmail.com",
        course: "physiology",
        image: "images/atika.jpg"
    },
    {
        name: "Muntaha Asif",
        age: 19,
        email: "muntahaasif82@gmail.com",
        course: "Data Science",
        image: "images/muntaha.jpeg"
    }
];

let container = document.getElementById("container");

for (let i = 0; i < students.length; i++) {
    let student = students[i];

    let card = document.createElement("div");
    card.className = "card";

    card.innerHTML += `
        <img src="${student.image}" alt="${student.name}">
        <h2>${student.name}</h2>
        <p><strong>Age:</strong> ${student.age}</p>
        <p><strong>Email:</strong> ${student.email}</p>
        <p><strong>Course:</strong> ${student.course}</p>
    `;

    container.appendChild(card);
}

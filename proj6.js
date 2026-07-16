async function getUsers() {

    let response = await fetch("https://jsonplaceholder.typicode.com/users");

    let users = await response.json();

    let list = document.getElementById("list");

    list.innerHTML = "";

    users.forEach(user => {
        list.innerHTML += `<li>${user.name}</li>`;
    });

}
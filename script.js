document.addEventListener("DOMContentLoaded", function() {

    const menuItems = document.querySelectorAll("#menu li");
    const pages = document.querySelectorAll(".page");
    const pageTitle = document.getElementById("pageTitle");
    const sidebar = document.getElementById("sidebar");

    // Sidebar toggle
    document.getElementById("menuBtn").onclick = () => {
        sidebar.classList.toggle("hide");
    };

    // Theme toggle
    document.getElementById("themeToggle").onclick = toggleTheme;

    // Menu click
    menuItems.forEach(item => {
        item.addEventListener("click", () => {

            menuItems.forEach(i => i.classList.remove("active"));
            pages.forEach(p => p.classList.remove("active"));

            item.classList.add("active");

            const page = document.getElementById(item.dataset.page);
            page.classList.add("active");

            pageTitle.textContent = item.textContent;

            sidebar.classList.add("hide");
        });
    });

    // Charts
    new Chart(document.getElementById("barChart"), {
        type: "bar",
        data: {
            labels: ["Jan","Feb","Mar","Apr","May","Jun"],
            datasets: [{
                label: "Revenue",
                data: [1200,1900,3000,2500,2200,3100],
                backgroundColor: "#6366f1"
            }]
        }
    });

    new Chart(document.getElementById("lineChart"), {
        type: "line",
        data: {
            labels: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
            datasets: [{
                label: "Visitors",
                data: [120,200,150,300,250,400,350],
                borderColor: "#f59e0b",
                fill:false
            }]
        }
    });

    // API + CRUD
    const api = "https://jsonplaceholder.typicode.com/users";
    let users = [];
    const table = document.getElementById("userTable");
    const form = document.getElementById("userForm");

    fetch(api)
    .then(res => res.json())
    .then(data => {
        users = data.slice(0,5);
        document.getElementById("userCount").textContent = users.length;
        renderUsers();
    });

    function renderUsers() {
        table.innerHTML = "";
        users.forEach(user => {
            table.innerHTML += `
                <tr>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                    <td>
                        <button onclick="editUser(${user.id})">Edit</button>
                        <button onclick="deleteUser(${user.id})">Delete</button>
                    </td>
                </tr>
            `;
        });
    }

    window.editUser = function(id){
        const user = users.find(u => u.id == id);
        document.getElementById("userId").value = user.id;
        document.getElementById("name").value = user.name;
        document.getElementById("email").value = user.email;
    }

    window.deleteUser = function(id){
        users = users.filter(u => u.id != id);
        renderUsers();
    }

    form.onsubmit = function(e){
        e.preventDefault();

        const id = document.getElementById("userId").value;
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;

        if(id){
            users = users.map(u => u.id == id ? {...u,name,email} : u);
        } else {
            users.push({id:Date.now(), name, email});
        }

        form.reset();
        renderUsers();
    }

});

function toggleTheme(){
    document.body.classList.toggle("dark");
}

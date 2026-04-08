const form = document.getElementById('userForm');
const userList = document.getElementById('usersTable');

async function loadUsers() {
    const res =await fetch('http://localhost:3000/api/users');
    const users = await res.json();

    if (userList){

   
    userList.innerHTML ='';

    users.forEach(user =>{
        const row = document.createElement('tr');

        row.innerHTML=`
        <td>${user.name}</td>
        <td>${user.age}</td>
        <td>
        <button onclick="deleteUser('${user._id}')">Delete</button>
        </td>`;

      userList.appendChild(row);

    });
}

 }

form.addEventListener('submit',async e =>{
    e.preventDefault();

    const name = form.name.value;
    const age = form.age.value;

    await fetch('http://localhost:3000/api/users',{
        method:'POST',
        headers:{'content-Type':'application/json'},
        body:JSON.stringify({name,age})
    });

    form.reset();
    loadUsers();

});

async function deleteUser(id) {
    await fetch(`http://localhost:3000/api/users/${id}`,{
        method:'DELETE'
    });
    loadUsers();
}

loadUsers();
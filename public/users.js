const form = document.getElementById('userForm');
const usersList = document.getElementById('usersList');

async function loadUsers(){
    try{
        const res = await fetch('http://localhost:3000/api/users');
        const users = await res.json();
        userList.innerHTML='';

        users.forEach(user =>{
            const li = document.createElement('li');
            li.textContent =`${user.name}-${user.age}`;

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Delete';
            deleteBtn.onclick = async() =>{
                await fetch(`http://localhost:3000/api/users/${user._id}`,{method:'DELETE'});
                loadUsers();
            };
            li.appendChild(deleteBtn);
            usersList.appendChild(li)
        });
    }catch(err){
        console.error('Error loading users:',err);
    }
}

form.addEventListener('submit',async(e)=>{
    e.preventDefault();
    const name = form.name.value;
    const age = form.age.value;
    try{
        await fetch ('http://localhost:3000/api/users',{
            method:'POST',
            header:{'content-type':'application/json'},
            body:JSON.stringify({name,age})
        });
        form.reset();
        loadUsers();
    }catch(err){
        console.error('error adding user', err)
    }
});

loadUsers();
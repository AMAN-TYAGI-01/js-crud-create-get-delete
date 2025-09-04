document.getElementById('btn').addEventListener("click",datainsert)

function datainsert(){
    let name=document.getElementById('name').value
    let email=document.getElementById('email').value
    let contact=document.getElementById('contact').value

    let api='http://localhost:3000/Info';
    
    fetch(api,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"

        },
        body:JSON.stringify({
            "name":name,
            "email":email,
            "contact":contact
        })

    })
    .then(res=>{
        alert("data insert successfully")
    })
}

// data show 

async function showdata(){
    // const api='http://localhost:3000/Info'
    let myobj=await fetch('http://localhost:3000/Info')
    let mydata=await myobj.json()

    let Table=`<table border=2px solid>
    <tr>
    <th>NAME</th>
    <th>EMAIL</th>
    <th>CONTACT</th>
    <th>DELETE</th>

    </tr>
    `
    mydata.map(key=>{
        Table+=`<tr>
        <td>${key.name}</td>
        <td>${key.email}</td>
        <td>${key.contact}</td>
        <td><button onclick="del(${key.id})">DELETE</button></td>
        </tr>`
    })
    Table+=`</table>`
    document.getElementById('demo').innerHTML=Table;


}

function del(id)
{
     let api=`http://localhost:3000/Info/${id}`;
     fetch(api, {method:'DELETE'}).then((res)=>{
        alert("Record Deleted!!!")
    })
}
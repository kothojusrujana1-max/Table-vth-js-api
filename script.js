// async function getData(){
// let api = "https://jsonplaceholder.typicode.com/todos";
// try{
//     //loading true
// let res=await fetch(api);
// let data = await res.json();
// console.log(data);
// }
// catch(err){
//     console.log("err handled");
// }
// finally{
//     //loading false
//     console.log("finally block");
// }
// }


let arr = [
    "I want to eat food @ 8am",
    "I want to attend class @ 3pm",
    "I want to go to temple @ 6pm"
];

function display(){
let trs="";
for(let i in arr){
    trs+=`
     <tr>
                <td>${arr[i]}</td>
                <td>
                    <button onclick="deletetask(${i});">Delete</button>
                </td>
                <td>
                    <button onclick="editTask(${i});">Edit</button>
                </td>
            </tr>
    `
}
let table=`
<table class="table" border="1px" >${trs}</table>
`
// console.log(table);
document.getElementById("ref").innerHTML = table;
}

display();

function deletetask(index){
    let res=confirm("are you sure to delete this?");
if(res == false){
    return;
}
    arr.splice(index,1);
    display();
}

function addTask(e){
    e.preventDefault();
    let TextBox = document.getElementById("TextBox");
    let enteredvalue=TextBox.value;
    //validate
    if(enteredvalue.trim()==""){
        alert("Please enter a task");
        return;
    }
    arr.push(enteredvalue);
    display();
    // console.log("add task");
    TextBox.value="";
}

function editTask(i){
   let editedTask= prompt("Edit a task");
   let res=confirm("Wanna edit");
   if(editedTask.trim()==""){
    alert("Please enter a task");
    return;
   }
   if(res == false){
       return;
   }
   arr[i]=editedTask;
    display();

}

async function getData(){
    let api = "https://jsonplaceholder.typicode.com/todos";
    try {
        let res = await fetch(api);
        let data = await res.json();
 
        for(let i = 0;i<15;i++){
            arr.push(data[i].title);
        }
        display();
    }
    catch (err) {
        console.log("err handled");
    }
}

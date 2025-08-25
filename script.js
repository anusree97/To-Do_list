const taskInput = document.getElementById("task")
const addTaskBtn = document.getElementById("addTask")
const deleteAllBtn = document.getElementById("deleteAll")
const list = document.getElementById("taskList")


// add Task
addTaskBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim()
    if (taskText === "") {
        alert("Enter a Task");
        return;
    }


    // create li
    const li = document.createElement("li");
    li.className = "list-group-item ";
    li.textContent = taskText;

    document.querySelector("ul").appendChild(li)

    // Toggle complete on click
    li.addEventListener("click", () => {
        li.classList.toggle("completed");
    })
    // Edit button
    const editBtn = document.createElement("button")
    editBtn.textContent = "Edit"
    editBtn.className = "btn btn-warning btn-sm ms-2"
    editBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const newTask = prompt("Edit your Task", li.firstChild.textContent);
        if (newTask) li.firstChild.textContent = newTask;
    })
    li.appendChild(editBtn);
    // delete button 
    const delBtn = document.createElement("button")
    delBtn.textContent = "Delete"
    delBtn.className = "btn btn-danger btn-sm ms-2"
    delBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        li.remove();
    })
    li.appendChild(delBtn);

})
// delete all
deleteAllBtn.addEventListener("click",()=>{
    list.innerHTML="";
});






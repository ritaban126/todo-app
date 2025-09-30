const inputBox = document.getElementById("todo-input");
const listContainer = document.getElementById("list-container");
editMode = false;
editTarget = null;

// Load tasks from localstorage when page load.
window.onload = function() {
    loadTask()
}

function addTask() {
    const taskText = inputBox.value.trim();
    // check in inputbox value if empty then give alert
    if(taskText === "") {
        alert("Please enter your todos");
    }
    if(editMode && editTarget){
        // editing existing task
        editTarget.querySelector("span").textContent = taskText;
        editMode = false;
        editTarget = null;
        inputBox.value = "";
        document.getElementById("btn").textContent = "Submit";
        return;
    }
    else{
        // if box is filled then create a li 
        let li = document.createElement("li");
        li.classList.add("li");
        // write span tag and give style 
        let span = document.createElement("span");
        span.textContent = inputBox.value;
        li.appendChild(span);

        // create icon container div
        let iconsDiv = document.createElement("div");
        iconsDiv.classList.add("icons");

        // create edit image
        let editImg = document.createElement("img");
        editImg.src = "pencil-fill.png";
        editImg.classList.add("edit");
        iconsDiv.appendChild(editImg);

        // create delete image
        let deleteImg = document.createElement("img");
        deleteImg.src = "delete-bin-line.png";
        deleteImg.classList.add("delete");
        iconsDiv.appendChild(deleteImg);

        li.appendChild(iconsDiv);
        listContainer.appendChild(li);

        // edit bitton functionality
        editImg.addEventListener('click', function() {
           inputBox.value = span.textContent;
           editMode = true;
           editTarget = li;
           document.getElementById("btn").textContent = "Update";
        })
        // delete button functionlality
        deleteImg.addEventListener('click', function() {
            li.remove();
        })
    }
    inputBox.value = "";
    saveData();   // save after saving task
}

function saveData() {
    // create a empty array
    const tasks = [];
    // in listitem variable store all li whic i create in listcontainer.
    const listItem = listContainer.querySelectorAll("li");
    // then every list i store in the tasks array as by the foreach
    listItem.forEach((li) => {
        //here li arguments which have span text this push in tasks array.
        tasks.push(li.querySelector("span").textContent);
    })
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTask() {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if(savedTasks) {
        savedTasks.forEach((taskText) => {
            let li = document.createElement("li");
            li.classList.add("li");
            let span = document.createElement("span");
            span.textContent = taskText;
            li.appendChild(span);

        
        let iconsDiv = document.createElement("div");
        iconsDiv.classList.add("icons");

        
        let editImg = document.createElement("img");
        editImg.src = "pencil-fill.png";
        editImg.classList.add("edit");
        iconsDiv.appendChild(editImg);

        
        let deleteImg = document.createElement("img");
        deleteImg.src = "delete-bin-line.png";
        deleteImg.classList.add("delete");
        iconsDiv.appendChild(deleteImg);

        li.appendChild(iconsDiv);
        listContainer.appendChild(li);

        editImg.addEventListener('click', function() {
            inputBox.value = span.textContent;
            editMode = true;
            editTarget = li;
            document.getElementById("btn").textContent = "Update";
        })
     
        deleteImg.addEventListener('click', function() {
            li.remove();
            saveData();
        });
    });
    };
};










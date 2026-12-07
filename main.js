let stuContainer = document.getElementById("stuContainer")
let addBtn = document.getElementById("addBtn")
let addStuForm = document.getElementById("addStuForm")
let addStu = document.getElementById("addStu")
let nameInput = document.getElementById("name")
let majorInput = document.getElementById("major")
let positionInput = document.getElementById("position")
let positionInfo = document.getElementById("positionInfo")
let unversityInput = document.getElementById("unversity")
let totalStu = document.getElementById("totalStu")
let heading = document.getElementById("heading")
let darkMode = document.getElementById("darkMode")
let cancelBtn = document.getElementById("cancelBtn")
let removeAll = document.getElementById("removeAll")
let insertStu = document.getElementById("insertStu")
let insertBtn = document.getElementById("insertBtn")

let students = [
    {
        name: "Lyza",
        major: "IT",
        university: "ETEC"
    },
    {
        name: "Panha",
        major: "CS",
        university: "RUPP"
    },
    {
        name: "Narak",
        major: "MATH",
        university: "ITC"
    }
]

let editIndex = null

function displayStudents(){
    stuContainer.innerHTML = `
        <table class="stu-list">
            <tr>
                <th>#</th>
                <th>Name</th>
                <th>Major</th>
                <th>University</th>
                <th>Action</th>
            </tr>
            ${students.map((stu, index) => `
                <tr>
                    <td>${index+1}</td>
                    <td>${stu.name}</td>
                    <td>${stu.major}</td>
                    <td>${stu.university}</td>
                    <td class="table-btn">
                        <button class="editBtn" data-index="${index}">Edit</button>
                        <button class="removeBtn"  data-index="${index}">Remove</button>
                    </td>
                </tr>
            `).join("")}
        </table>
    `
    totalStu.textContent = `Total Student: ${students.length}`

    let editBtn = document.querySelectorAll(".editBtn")
    let removeBtn = document.querySelectorAll(".removeBtn")


    // remove event 
    removeBtn.forEach((btn) => {
        btn.addEventListener("click", function(){
            let index = Number(btn.dataset.index)
            
            let check = confirm(`Are you sure to remove ${students[index].name}?`)
            if(check){
                students.splice(index,1)
                displayStudents() 
            }
        })
    })

    // edit event
    editBtn.forEach((btn) => {
        btn.addEventListener("click", function(){
            editIndex = Number(btn.dataset.index)
            addStuForm.style.display = "flex"
            addStu.textContent = "Update"
            addBtn.style.display = "none"
            cancelBtn.style.display = "inline-block"
            positionInfo.style.display = "none"
            insertBtn.style.display = "none"
            addStu.style.display = "inline-block"

            nameInput.value = students[editIndex].name
            majorInput.value = students[editIndex].major
            unversityInput.value = students[editIndex].university  
        })
    })

    if(students.length<1){
        removeAll.style.display = "none"
        insertStu.style.display = "none"
        stuContainer.innerHTML = `
            <div class="noStu">
                <img src="https://img.icons8.com/?size=100&id=25220&format=png&color=000000" alt="">
                <h3>No Students Found</h3>
                <p>Start by adding your first student</p>
            </div>
        `
    }else{
        removeAll.style.display = "inline-block"
    }
}

displayStudents()

// form event
addBtn.addEventListener("click", function(){
    editIndex = null
    addStu.textContent = "Add"
    addStuForm.style.display = "flex"
    cancelBtn.style.display = "inline-block"
    addBtn.style.display = "none"
    addStu.style.display = "inline-block"
    insertStu.style.display = "none"
})

// add stu event
addStu.addEventListener("click", function(event){
    event.preventDefault()

    if(nameInput.value.trim() === "" || majorInput.value.trim() === "" || unversityInput.value.trim() === ""){
        alert("Enter all information before add!")
    }else{
        if(editIndex === null){
            students.push({
                name: nameInput.value,
                major: majorInput.value,
                university: unversityInput.value
            })
        }else{
            students.splice(editIndex, 1, {
                name: nameInput.value,
                major: majorInput.value,
                university: unversityInput.value
            })
        }
        
        displayStudents()

        nameInput.value = ""
        majorInput.value = ""
        unversityInput.value = ""

        addStuForm.style.display = "none"
        addStu.textContent = "Add"
        addBtn.style.display = "inline-block"
        cancelBtn.style.display = "none"
        insertStu.style.display = "inline-block"

        editIndex = null
    } 
})

heading.addEventListener("mouseover", function(){
    heading.classList.toggle("blue")
})
heading.addEventListener("dblclick", function(){
    while(true){
        heading.textContent = prompt("Enter new heading...")
        if(heading.textContent.trim() != ""){
            break
        }
    }
})

let tr = document.querySelectorAll("tr")

tr.forEach((e) => {
    e.addEventListener("dblclick", function(){
        e.classList.toggle("highlight")
    })
})

darkMode.addEventListener("click", function(){
    document.body.classList.toggle("darkMode")
    if(document.body.classList.contains("darkMode")){
        darkMode.textContent = "Light Mode"
    }else{
        darkMode.textContent = "Dark Mode"
    }
})

cancelBtn.addEventListener("click", function(){
    nameInput.value = ""
    majorInput.value = ""
    unversityInput.value = ""
    positionInput.value = ""

    addStuForm.style.display = "none"
    addStu.textContent = "Add"
    addBtn.style.display = "inline-block"
    insertStu.style.display = "inline-block"
    cancelBtn.style.display = "none"
    positionInfo.style.display = "none"
    insertBtn.style.display = "none"

    editIndex = null
})

removeAll.addEventListener("click", function(){
    let check = confirm("Are you sure to delete all student?")
    if(check){
        students = []
        displayStudents()
    }
})

insertStu.addEventListener("click", function(){
    addStuForm.style.display = "flex"
    addBtn.style.display = "none"
    addStu.style.display = "none"
    insertStu.style.display = "none"
    cancelBtn.style.display = "inline-block"
    insertBtn.style.display = "inline-block"
    positionInfo.style.display = "flex"
})

insertBtn.addEventListener("click", function(event){
    event.preventDefault()
    let position = Number(positionInput.value)
    if(position < 1 || position > students.length+1){
        alert(`Please enter valid position!`)
        return
    }
    students.splice(position-1, 0, {
        name: nameInput.value,
        major: majorInput.value,
        university: unversityInput.value
    })

    displayStudents()

    nameInput.value = ""
    majorInput.value = ""
    unversityInput.value = ""
    positionInput.value = ""

    addStuForm.style.display = "none"
    addBtn.style.display = "inline-block"
    cancelBtn.style.display = "none"
    insertStu.style.display = "inline-block"
    positionInfo.style.display = "none"

})
let currentSlide = 0;

const slides = document.querySelectorAll(".slide");
const indicators = document.querySelectorAll(".indicator");

const previousBtn = document.querySelector(".previous-btn");
const nextBtn = document.querySelector(".next-btn");

function showSlide() {
    slides.forEach(function (slide) {
        slide.classList.remove("active");
    });
    

    indicators.forEach(function (indicator) {
        indicator.classList.remove("active");
    });

    slides[currentSlide].classList.add("active");
    indicators[currentSlide].classList.add("active");
}


nextBtn.addEventListener("click", function () {
    currentSlide++;

    if (currentSlide === slides.length) {
        currentSlide = 0;
    }

    showSlide();
});


previousBtn.addEventListener("click", function () {
    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    showSlide();
});


indicators.forEach(function (indicator, index) {
    indicator.addEventListener("click", function () {
        currentSlide = index;
        showSlide();
    });
});


setInterval(function () {
    currentSlide++;

    if (currentSlide === slides.length) {
        currentSlide = 0;
    }

    showSlide();
}, 5000);



const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");
const remainingCount = document.getElementById("remainingCount");

const emptyMessage = document.getElementById("emptyMessage");


function addTask(taskText) {

    if (taskText === "") {
        alert("Please enter a cuisine name.");
        return;
    }


    const listItem = document.createElement("li");


    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";


    const taskName = document.createElement("span");
    taskName.textContent = taskText;


    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";


    listItem.appendChild(checkbox);
    listItem.appendChild(taskName);
    listItem.appendChild(deleteButton);


    taskList.appendChild(listItem);


    taskInput.value = "";


    updateCounts();


    checkbox.addEventListener("change", function () {

        if (checkbox.checked) {
            taskName.style.textDecoration = "line-through";
        } else {
            taskName.style.textDecoration = "none";
        }

        updateCounts();
    });


    deleteButton.addEventListener("click", function () {
    
        listItem.remove();

        updateCounts();
       
    });
}



function updateCounts() {

    const allTasks = document.querySelectorAll("#taskList li");

    const completedTasks = document.querySelectorAll(
        "#taskList input[type='checkbox']:checked"
    );


    totalCount.textContent = allTasks.length;

    completedCount.textContent = completedTasks.length;

    remainingCount.textContent =
        allTasks.length - completedTasks.length;


    if (allTasks.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }
}


addTaskBtn.addEventListener("click", function () {

    const taskText = taskInput.value.trim();

    addTask(taskText);
});
  

taskInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        const taskText = taskInput.value.trim();

        addTask(taskText);
    }
});


const carouselTaskButtons =
    document.querySelectorAll(".add-task-btn");


carouselTaskButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const taskText = button.getAttribute("data-task");

        addTask(taskText);
    });
});


updateCounts();
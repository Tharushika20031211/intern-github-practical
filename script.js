function addTask() {

    let input = document.getElementById("taskInput");
    let taskName = input.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.textContent = taskName;

    let button = document.createElement("button");
    button.textContent = "Complete";
    button.className = "complete-btn";

    button.onclick = function() {

        let completedList =
            document.getElementById("completedList");

        button.remove();

        completedList.appendChild(li);
        updateDashboard();

    };

    li.appendChild(span);
    li.appendChild(button);

    document.getElementById("taskList").appendChild(li);

    input.value = "";
    updateDashboard();
}
function updateDashboard() {

    let total = document.querySelectorAll("#taskList li").length +
                document.querySelectorAll("#completedList li").length;

    let completed = document.querySelectorAll("#completedList li").length;

    let pending = total - completed;

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("pendingTasks").textContent = pending;
}
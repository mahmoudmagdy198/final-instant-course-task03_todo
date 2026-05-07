const todoFieldElement = document.querySelector("#todoField");
const formFieldElement = document.querySelector("#formField");
const tbodyFieldElement = document.querySelector("#tbodyField");
const taskInputElement = document.querySelector("#taskInput");
const dateInputElement = document.querySelector("#dateInput");
//=========
const navbarElement = document.querySelector(".navbar");
//==========

//================================================================================================
//================================== scroll and change text color task ============================
document.addEventListener("scroll", function () {
  if (window.scrollY > 50) {
    navbarElement.classList.replace("bg-red-100", "bg-red-500");
  } else {
    navbarElement.classList.replace("bg-red-500", "bg-red-100");
  }
});

document.querySelectorAll(".btns").forEach(function (btn) {
  btn.onclick = function () {
    const classesChange = document.querySelector("#text").classList;
    classesChange.replace(classesChange[3], `text-${btn.dataset.color}-500`);
  };
});

//================================================================================
//============================================= todo task ===============================
function createElementFromHTML(htmlString) {
  const tr = document.createElement("tr");
  tr.innerHTML = htmlString.trim();

  return tr;
}

if (localStorage.length) {
  for (let i = 0; i < localStorage.length; i++) {
    const table = createElementFromHTML(`
        <td class="">
                      <div class="flex items-center gap-3">
                        <div>
                          <div class="taskId text-gray-800 font-bold">${JSON.parse(localStorage.getItem(i.toString())).id}</div>
                        </div>
                      </div>
                    </td>
                    <td class="taskField">
                      <div class="flex items-center gap-3">
                        <div>
                          <div class="taskInputValue text-gray-800 font-bold">${JSON.parse(localStorage.getItem(i.toString())).task}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span class="badge badge-ghost text-gray-800 badge-sm"
                        >${JSON.parse(localStorage.getItem(i.toString())).date}</span
                      >
                    </td>
                    <td class="text-end">
                      <button  class="doneBtn btn btn-success btn-xs">Done</button>
                      <button  class="deleteBtn btn btn-error btn-xs">Delete</button>
                    </td>`);

    //===============================
    tbodyFieldElement.appendChild(table);
  }
}

// ========================= submit click =======================
// ========================= add task row =======================
formFieldElement.addEventListener("submit", function (e) {
  e.preventDefault();
  let taskInputValue = taskInputElement.value.trim();
  let dateInputValue = dateInputElement.value;

  if (dateInputValue === "") {
    dateInputValue = new Date();
  }
  if (taskInputValue === "") {
    e.preventDefault();
    alert("add atleast what is in your mind!!");
  } else {
    const table = createElementFromHTML(`
      <td class="">
                    <div class="flex items-center gap-3">
                      <div>
                        <div class="taskId text-gray-800 font-bold">${localStorage.length + 1}</div>
                      </div>
                    </div>
                  </td>
                  <td class="taskField">
                    <div class="flex items-center gap-3">
                      <div>
                        <div class="taskInputValue text-gray-800 font-bold">${taskInputValue}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span class="badge badge-ghost text-gray-800 badge-sm"
                      >${dateInputValue}</span
                    >
                  </td>
                  <td class="text-end">
                    <button  class="doneBtn btn btn-success btn-xs">Done</button>
                    <button  class="deleteBtn btn btn-error btn-xs">Delete</button>
                  </td>`);

    //============================
    const taskObj = {
      id: localStorage.length,
      task: taskInputValue,
      date: dateInputValue,
    };
    localStorage.setItem(
      localStorage.length.toString(),
      JSON.stringify(taskObj),
    );
    tbodyFieldElement.appendChild(table);

    taskInputElement.value = "";
    dateInputElement.value = "";
  }
});

//========================= handle remove , done clicks in each row ===========
tbodyFieldElement.addEventListener("click", function (e) {
  if (e.target.classList.contains("deleteBtn")) {
    const row = e.target.closest("tr");
    const rowId = row.children[0].querySelector(".taskId").innerHTML;
    row.remove();
    localStorage.removeItem(rowId - 1);

    //console.log("deleted");
  }

  if (e.target.classList.contains("doneBtn")) {
    const row = e.target.closest("tr");
    const taskText = row.querySelector(".taskInputValue");
    taskText.classList.toggle("line-through");
    taskText.classList.toggle("text-green-500");
    //console.log("done");
  }
});
//====================================================
//=====================================================

const themebtn = document.getElementById("theme"); //theme btn ke liye 
const btnc = document.getElementById("btnc"); // btn ke andr dot ke liye 

const taskInput = document.getElementById("taskt"); // task tittle ke liye ye
const catSelect = document.getElementById("category") // task ki category select krne ka
const addtskBtn = document.getElementById("addtask"); // add task btn

const taskcon = document.getElementById("taskcon"); // yaha task dikega

const pendingel = document.getElementById("pending"); // pending task ke liye
const completedel = document.getElementById("completed"); // completed task ke liye 

const searchInput = document.getElementById("searchinput"); // search input ke liye
const filterCat = document.getElementById("filtercat");
const clearallbtn = document.getElementById("clr");

const demoinput = document.getElementById("inputs");
const checkbtn = document.getElementById("checkBtn");
const outputel = document.getElementById("output");

const grandparent = document.getElementById("grandparent");
const parent = document.getElementById("parent");
const child = document.getElementById("child");
const clearlogbtn = document.getElementById("clearlog");
const logel = document.getElementById("log");


let tasks = []; // iske andar hamare sare tasks rhe pichle wale bhi 
let taskid = 1; // har task ko ek unique id denge 

function loadfromstorage() {
    const saved = localStorage.getItem("tasks");
    if (saved) {
        tasks = JSON.parse(saved);

        if (tasks.length > 0) {
            taskid = tasks[tasks.length - 1].id + 1;  // isse samajhna hai theeke
        }
    }
}


function savetostorage() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

const savedtheme = localStorage.getItem("theme") || "dark";
applyTheme(savedtheme);

function applyTheme(mode) {
    if (mode === "light") {

        document.body.setAttribute("data-theme", "light");

        document.body.classList.add("light-mode");


        document.body.style.backgroundColor = "#84827dff";
        document.body.style.color = "#1a1a1a";
        themebtn.textContent = ""; // button ka text hatao
        themebtn.prepend(btnc);    // dot wapas andar daalo
        themebtn.append(document.createTextNode(" Light Mode"));
        btnc.style.backgroundColor = "#1a1a1a";
    } else {
        document.body.setAttribute("data-theme", "dark");

        document.body.classList.remove("light-mode");

        document.body.style.backgroundColor = "#15140F";
        document.body.style.color = "white";
        themebtn.textContent = "";
        themebtn.prepend(btnc);
        themebtn.append(document.createTextNode(" Dark Mode"));
        btnc.style.backgroundColor = "#B5562C";
    }

    console.log("Current theme(via dataset):", document.body.dataset.theme);

    localStorage.setItem("theme", mode);


}

themebtn.addEventListener("click", () => {
    const currenttheme = document.body.getAttribute("data-theme");

    if (currenttheme === "dark") {
        applyTheme("light");
    } else {
        applyTheme("dark");
    }
})


addtskBtn.addEventListener("click", (e) => {

    e.preventDefault();

    const title = taskInput.value.trim();

    if (title === "") {
        alert("Please Enter a TASK")
        return;
    }

    const category = catSelect.value;

    const netsk = {
        id: taskid,
        title: title,
        category: category,
        status: "pending"
    }

    taskid++;
    tasks.push(netsk);
    savetostorage();
    renderTasks();
    taskInput.value = "";
    taskInput.focus();
});

function renderTasks() {
    taskcon.innerHTML = "";

    const searchv = searchInput ? searchInput.value.toLowerCase() : "";
    const filterv = filterCat ? filterCat.value : "All Categories";

    const filtered = tasks.filter((task) => {
        const matchSearch = task.title.toLowerCase().includes(searchv);
        const matchFilter = filterv === "All Categories" || task.category === filterv;
        return matchSearch && matchFilter;
    })

    if (filtered.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty";
        empty.append(document.createTextNode("No tasks yet - add one above ."));
        taskcon.appendChild(empty);
        updateCounters();
        return;
    }

    const fragment = document.createDocumentFragment();

    filtered.forEach((task) => {
        const card = buildcard(task);
        fragment.appendChild(card);
    })

    taskcon.appendChild(fragment);

    updateCounters();

}


function buildcard(task) {

    const card = document.createElement("div");
    card.className = "taskcard";

    card.setAttribute("data-id", task.id);
    card.setAttribute("data-status", task.status);
    card.setAttribute("data-category", task.category);

    if (task.status === "completed") {
        card.style.opacity = "0.6";
        card.style.borderLeft = " 4px solid #4caf50"
    } else {
        card.style.borderLeft = "4px solid #B5562C"
    }

    card.style.background = "#1e1c16";
    card.style.borderRadius = "12px";
    card.style.padding = "16px";
    card.style.display = "flex";
    card.style.justifyContent = "space-between";
    card.style.alignItems = "center";
    card.style.border = "1px solid #333";

    const left = document.createElement("div");

    const titlee1 = document.createElement("p")
    titlee1.style.color = "white";
    titlee1.style.fontWeight = "600";
    titlee1.style.fontSize = "16px";
    titlee1.style.margin = "0 0 6px 0";

    if (task.status === "completed") {
        titlee1.style.textDecoration = "line-through";
    }

    titlee1.appendChild(document.createTextNode(task.title))

    const badge = document.createElement("span");
    badge.style.fontSize = "12px";
    badge.style.background = "#B5562C33";
    badge.style.color = "#B5562C";
    badge.style.padding = "2px 10px";
    badge.style.borderRadius = "999px";
    badge.appendChild(document.createTextNode(task.category));


    left.append(titlee1, badge);

    const right = document.createElement("div");
    right.style.display = "flex";
    right.style.gap = "8px";

    const editbtn = document.createElement("button");
    editbtn.appendChild(document.createTextNode("✏️ Edit"));
    editbtn.className = "action-btn";
    editbtn.setAttribute("data-action", "edit");

    const completebtn = document.createElement("button");
    completebtn.appendChild(
        document.createTextNode(task.status === "completed" ? " Undo" : "✅ Done")
    );
    completebtn.className = "action-btn";
    completebtn.setAttribute("data-action", "complete");

    const deletebtn = document.createElement("button");
    deletebtn.appendChild(document.createTextNode(" 🗑️ Delete"))
    deletebtn.className = "action-btn";
    deletebtn.setAttribute("data-action", "delete");

    [editbtn, completebtn, deletebtn].forEach((btn) => {
        btn.style.padding = "8px 12px";
        btn.style.border = "1px solid #333";
        btn.style.borderRadius = "8px";
        btn.style.cursor = "pointer";
        btn.style.fontSize = "13px";
        btn.style.background = "transparent";
        btn.style.color = "white";
    });

    right.append(editbtn, completebtn, deletebtn);

    card.appendChild(left);
    card.append(right);

    return card;
}


taskcon.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");

    if (!btn) return;

    const card = btn.closest(".taskcard");
    if (!card) return;

    const id = Number(card.dataset.id);
    const action = btn.dataset.action;

    if (action === "delete") {
        deleteTask(id, card);
    } else if (action === "complete") {
        completeTask(id, card);
    } else if (action === "edit") {
        editTask(id, card);
    }
});

function deleteTask(id, card) {

    card.remove();

    tasks = tasks.filter((t) => t.id !== id);
    savetostorage();
    updateCounters();
}

function completeTask(id, card) {

    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    if (task.status === "pending") {
        task.status = "completed";
    } else {
        task.status = "pending";
    }

    savetostorage();
    updateCounters();

    renderTasks();
}

function editTask(id, card) {

    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    const title1 = card.querySelector("p");

    const input = document.createElement("input");
    input.type = "text";
    input.value = task.title; // property set karna (.value)
    input.style.background = "#333";
    input.style.color = "white";
    input.style.border = "1px solid #B5562C";
    input.style.borderRadius = "8px";
    input.style.padding = "6px 10px";
    input.style.fontSize = "15px";
    input.style.width = "100%";

    title1.replaceWith(input);
    input.focus();
    input.select();

    function saveedit() {
        const newtitle = input.value.trim();
        if (newtitle) {
            task.title = newtitle;
        }
        savetostorage();
        updateCounters();

    }

    input.addEventListener("blur", saveedit, { once: true });
    input.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") input.blur();
        if (ev.key === "Escape") renderTasks();
    })

}

function updateCounters() {
    const pending = tasks.filter((t) => t.status === "pending").length;
    const completed = tasks.filter((t) => t.status === "completed").length;
    pendingel.textContent = pending;
    completedel.textContent = completed;
}

if (searchInput) {
    searchInput.addEventListener("input", renderTasks); // har key press pe re-render
}
if (filterCat) {
    filterCat.addEventListener("change", renderTasks); // dropdown change pe re-render
}



if (clearallbtn) {
    clearallbtn.addEventListener("click", () => {
        if (tasks.length === 0) return;
        const sure = confirm("Pakka? Sare tasks delete ho jaye");
        if (sure) {
            tasks = [];
            savetostorage();

            renderTasks()
        }
    })
}

if (checkbtn) {
    checkbtn.addEventListener("click", () => {

        const propertyValue = demoinput.value;
        const attributeValue = demoinput.getAttribute("value");

        const result = `
input.value (Property)          = "${propertyValue}"
input.getAttribute("value") (Attribute) = "${attributeValue}"

Difference:
→ Property (.value) live hai — type karo toh turant badal jaata hai
→ Attribute (getAttribute) static hai — HTML mein jo likha wahi rahenga

hasAttribute("value") = ${demoinput.hasAttribute("value")}

Ab setAttribute se attribute update karte hain:`;

        // setAttribute — HTML attribute update karo
        demoinput.setAttribute("value", propertyValue);

        outputel.textContent = result +
            `\nsetAttribute("value", "${propertyValue}") → ab attribute bhi property jaisa hai`;


        demoinput.setAttribute("data-checked", "yes");
        console.log("data-checked set:", demoinput.getAttribute("data-checked"));
        demoinput.removeAttribute("data-checked");
        console.log("data-checked after remove:", demoinput.getAttribute("data-checked")); // null
    });
}


function addlog(message) {
    logel.textContent += "\n" + message;
}

grandparent.addEventListener("click", () => addlog(" Capture -> Grandparent"), true)
parent.addEventListener("click", () => addlog(" Capture -> Parent"), true);
child.addEventListener("click", () => addlog(" Capture -> Child"), true);


child.addEventListener("click", () => addlog(" Bubble  <- Child"));
parent.addEventListener("click", () => addlog(" Bubble  <- Parent"));
grandparent.addEventListener("click", () => addlog("🫧 BUBBLE  ← Grandparent"));

clearlogbtn.addEventListener("click", () => {
    logel.textContent = " Event log will appear here...";
});

loadfromstorage();
renderTasks();
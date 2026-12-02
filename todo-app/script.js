const form = document.getElementById("form");
const input = document.getElementById("input");
const list = document.getElementById("list");
const count = document.getElementById("count");

let todos = [];
try {
  todos = JSON.parse(localStorage.getItem("todos")) || [];
} catch (e) {
  todos = [];
}

function save() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function render() {
  list.innerHTML = "";

  const sisa = todos.filter((t) => !t.done).length;
  count.textContent =
    todos.length === 0
      ? "Belum ada tugas"
      : sisa + " dari " + todos.length + " tugas belum selesai";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    if (todo.done) li.classList.add("done");

    const span = document.createElement("span");
    span.textContent = todo.text;
    span.addEventListener("click", () => {
      todo.done = !todo.done;
      save();
      render();
    });

    const del = document.createElement("button");
    del.textContent = "Hapus";
    del.addEventListener("click", () => {
      todos.splice(index, 1);
      save();
      render();
    });

    li.append(span, del);
    list.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  todos.push({ text, done: false });
  input.value = "";
  save();
  render();
});

render();
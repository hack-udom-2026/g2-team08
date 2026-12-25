// JavaScript: สิ่งที่เกิดขึ้นตอนกด
const input = document.querySelector("input");
const button = document.querySelector("button");
const list = document.querySelector("ul");

function setupItem(item, data) {
  const text = document.createElement("span");
  text.textContent = data.title;
  text.contentEditable = "true";
  text.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      text.blur();
    }
  });
  text.addEventListener("blur", () => {
    const title = text.textContent.trim();
    if (title === "" || title === data.title) {
      text.textContent = data.title;
      return;
    }
    fetch(`/api/items/${data.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title })
    }).then((response) => {
      if (response.ok) loadItems();
    });
  });

  const remove = document.createElement("button");
  remove.textContent = "ลบ";
  remove.addEventListener("click", () => {
    fetch(`/api/items/${data.id}`, { method: "DELETE" }).then((response) => {
      if (response.ok) loadItems();
    });
  });

  item.replaceChildren(text, remove);
}

function loadItems() {
  fetch("/api/items")
    .then((response) => response.json())
    .then((items) => {
      list.replaceChildren();
      for (const item of items) {
        const li = document.createElement("li");
        setupItem(li, item);
        list.appendChild(li);
      }
    });
}

button.addEventListener("click", () => {
  const title = input.value.trim();
  if (title === "") return;

  fetch("/api/items", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  }).then((response) => {
    if (response.ok) {
      input.value = "";
      loadItems();
    }
  });
});

loadItems();

// JavaScript: สิ่งที่เกิดขึ้นตอนกด
const input = document.querySelector("input");
const button = document.querySelector("button");
const list = document.querySelector("ul");

function setupItem(item) {
  const text = document.createElement("span");
  text.textContent = item.textContent.trim();
  text.contentEditable = "true";
  text.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      text.blur();
    }
  });

  const remove = document.createElement("button");
  remove.textContent = "ลบ";
  remove.addEventListener("click", () => item.remove());

  item.replaceChildren(text, remove);
}

document.querySelectorAll("li").forEach(setupItem);

button.addEventListener("click", () => {
  const title = input.value.trim();
  if (title === "") return;

  const item = document.createElement("li");
  item.textContent = title;
  setupItem(item);
  list.appendChild(item);
  input.value = "";
});

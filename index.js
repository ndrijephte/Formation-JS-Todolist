const insertListForm = document.querySelector("form");

// const todoList = document.querySelector("ul");

// Ajouter des éléments
insertListForm.addEventListener("submit", (e) => {
  e.preventDefault();

  list.innerHTML += `<li> ${item.value}<li/>`;
  item.value = "";
});

// Supprimer des éléments au click
list.addEventListener("click", (e) => {
  if (e.target.classList.contains("checked")) {
    e.target.remove();
  } else {
    e.target.classList.add("checked");
  }
});

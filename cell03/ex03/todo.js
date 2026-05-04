const parent = document.getElementById("ft_list");

const addChild = document.getElementById("add-child");
addChild.addEventListener("click", () => {
  let signe = prompt("quel est le nom de la tache");

  if (signe != null && signe != "") {
    const child = document.createElement("div");
    child.classList.add("child");
    child.textContent =  signe;
    parent.prepend(child);

    child.addEventListener("click", () => {
      let confirmation = prompt("veux-tu supprimer ? (oui) ou (non)");

      if (confirmation === "oui") {
        child.remove();
      }
    });

  }
});

const filters = document.querySelectorAll("[data-filter]");
const tiles = document.querySelectorAll(".bottle-card");
const search = document.querySelector(".search-input");
let statusFilter = "all";
function refresh() {
  const q = search.value.trim().toLowerCase();
  let count = 0;
  for (const tile of tiles) {
    tile.hidden =
      !(statusFilter === "all" || statusFilter === tile.dataset.status) ||
      !tile.dataset.search.includes(q);
    if (!tile.hidden) count++;
  }
  document.querySelector(".empty").hidden = count > 0;
}
for (const button of filters)
  button.onclick = () => {
    statusFilter = button.dataset.filter;
    for (const f of filters) {
      f.classList.toggle("active", f === button);
      f.setAttribute("aria-pressed", String(f === button));
    }
    refresh();
  };
search.oninput = refresh;
for (const tile of tiles) {
  const dialog = document.getElementById(tile.getAttribute("aria-controls"));
  tile.onclick = () => dialog.showModal();
  dialog.querySelector("button").onclick = () => dialog.close();
  dialog.onclick = (e) => {
    if (e.clientX < dialog.getBoundingClientRect().left) dialog.close();
  };
}
refresh();

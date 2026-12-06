const cards = document.querySelectorAll(".media-card");

cards.forEach(card => {

    card.addEventListener("dragstart", () => {
        card.classList.add("dragging");
    });

    card.addEventListener("dragend", () => {
        card.classList.remove("dragging");
    });

});

const dashboard = document.getElementById("dashboard");

dashboard.addEventListener("dragover", (e) => {

    e.preventDefault();

    const draggedCard =
        document.querySelector(".dragging");

    dashboard.appendChild(draggedCard);

});
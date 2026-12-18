"use strict";

// Делегований обробник відкриває опис вибраного парфуму з колекції карток.
const perfumeGrid = document.querySelector(".perfume-grid");
const detailDialog = document.querySelector("#perfume-detail-dialog");
const detailTitle = document.querySelector("#perfume-detail-title");
const detailBrand = document.querySelector("#perfume-detail-brand");
const detailFamily = document.querySelector("#perfume-detail-family");
const detailNotes = document.querySelector("#perfume-detail-notes");

perfumeGrid.addEventListener("click", event => {
    const trigger = event.target.closest(".perfume-detail-button");
    if (!trigger || !perfumeGrid.contains(trigger)) return;

    const card = trigger.closest(".perfume-card");
    detailTitle.textContent = card.querySelector("h3").textContent;
    detailBrand.textContent = card.querySelector(".brand").textContent;
    detailFamily.textContent = card.querySelector(".family-name").textContent;
    detailNotes.textContent = `Notes: ${card.dataset.notes || "Not listed"}`;
    detailDialog.showModal();
});

document.querySelector("#close-perfume-detail").addEventListener("click", () => detailDialog.close());
detailDialog.addEventListener("click", event => {
    if (event.target === detailDialog) detailDialog.close();
});

"use strict";

const images = [
    { preview: "../../images/collection2.jpg", original: "../../images/collection2.jpg", description: "Perfume bottles arranged beside lavender" },
    { preview: "../../images/custom.jpg", original: "../../images/custom.jpg", description: "A perfume bottle held in front of a fragrance display" },
    { preview: "../../images/collection3.jpg", original: "../../images/collection3.jpg", description: "A close view of a personal perfume collection" },
    { preview: "../../images/collection.jpg", original: "../../images/collection.jpg", description: "A shelf of fragrance bottles" },
    { preview: "../../images/jom.jpg", original: "../../images/jom.jpg", description: "Several fragrance bottles arranged on fabric" },
    { preview: "../../images/minip.jpg", original: "../../images/minip.jpg", description: "Small perfume bottles resting in a hand" },
    { preview: "../../images/bigcollection.jpg", original: "../../images/bigcollection.jpg", description: "A large perfume collection on wooden shelves" },
    { preview: "../../images/diptyque.jpg", original: "../../images/diptyque.jpg", description: "A display of perfume bottles in a fragrance shop" },
    { preview: "../../images/minis.jpg", original: "../../images/minis.jpg", description: "A basket filled with perfume samples" }
];

const gallery = document.querySelector(".gallery");
const galleryMarkup = images.map(({ preview, original, description }) => {
    const item = document.createElement("li");
    item.className = "gallery-item";
    const link = document.createElement("a");
    link.className = "gallery-link";
    link.href = original;
    link.dataset.original = original;
    link.dataset.description = description;
    const image = document.createElement("img");
    image.className = "gallery-image";
    image.src = preview;
    image.alt = description;
    image.loading = "lazy";
    link.append(image);
    item.append(link);
    return item;
});
gallery.append(...galleryMarkup);

gallery.addEventListener("click", event => {
    const link = event.target.closest("a.gallery-link");
    if (!link || !gallery.contains(link)) return;
    event.preventDefault();

    const original = link.href;
    const description = link.dataset.description;
    console.log("Original image:", original);

    if (window.basicLightbox) {
        const image = document.createElement("img");
        image.className = "lightbox-image";
        image.src = original;
        image.alt = description;
        window.basicLightbox.create(image, { className: "sillage-lightbox" }).show();
    } else {
        const fallback = document.querySelector("#gallery-fallback");
        const fallbackImage = document.querySelector("#gallery-fallback-image");
        fallbackImage.src = original;
        fallbackImage.alt = description;
        fallback.showModal();
    }
});

document.querySelector(".gallery-fallback-close").addEventListener("click", () => {
    document.querySelector("#gallery-fallback").close();
});
document.querySelector("#gallery-fallback").addEventListener("click", event => {
    if (event.target === event.currentTarget) event.currentTarget.close();
});

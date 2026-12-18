"use strict";

const communityPhotos = [
    { file: "collection2.jpg", alt: "Perfume bottles arranged beside lavender" },
    { file: "custom.jpg", alt: "A perfume bottle held in front of a fragrance display" },
    { file: "collection3.jpg", alt: "A close view of a personal perfume collection" },
    { file: "collection.jpg", alt: "A shelf of fragrance bottles" },
    { file: "jom.jpg", alt: "Several fragrance bottles arranged on fabric" },
    { file: "minip.jpg", alt: "Small perfume bottles resting in a hand" },
    { file: "bigcollection.jpg", alt: "A large perfume collection on wooden shelves" },
    { file: "diptyque.jpg", alt: "A display of perfume bottles in a fragrance shop" },
    { file: "minis.jpg", alt: "A basket filled with perfume samples" }
];

const communityGallery = document.querySelector(".community-gallery");
const communityItems = communityPhotos.map(({ file, alt }) => {
    const source = `images/${file}`;
    const item = document.createElement("li");
    item.className = "community-gallery-item";
    const link = document.createElement("a");
    link.className = "community-gallery-link";
    link.href = source;
    link.dataset.original = source;
    link.setAttribute("aria-label", alt);
    const image = document.createElement("img");
    image.className = "community-gallery-image";
    image.src = source;
    image.alt = alt;
    image.loading = "lazy";
    link.append(image);
    item.append(link);
    return item;
});
communityGallery.append(...communityItems);

// Delegation opens the selected community photo in the lightbox.
communityGallery.addEventListener("click", event => {
    const link = event.target.closest("a.community-gallery-link");
    if (!link || !communityGallery.contains(link)) return;
    event.preventDefault();

    const fallback = document.querySelector("#community-lightbox-fallback");
    const fallbackImage = document.querySelector("#community-lightbox-image");
    fallbackImage.src = link.href;
    fallbackImage.alt = link.getAttribute("aria-label");
    fallback.showModal();
});

const communityFallback = document.querySelector("#community-lightbox-fallback");
document.querySelector(".community-lightbox-close").addEventListener("click", () => communityFallback.close());
communityFallback.addEventListener("click", event => {
    if (event.target === event.currentTarget) communityFallback.close();
});

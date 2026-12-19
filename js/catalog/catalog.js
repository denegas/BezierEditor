const catalogHtml = document.querySelector('.catalog');
const catalogLineItemsHtml = document.querySelector('.catalog-line-items');
const catalogLineItemTemplateHtml = document.querySelector('#catalog-line-item-template');

let item = {
    name: "Cubic",
    creator: "Obamabinladen02",
    creationDate: "12-11-2026",
};

const items = [
    item,
    item,
    item,
    item,
    item,
    item,
    item,
    item,
    item,
    item,
    item,
    item,
    item,
    item,
    item,
    item,
];

let itemsPerPage = 10;

function createCatalogLineItem(name, creator, creationDate) {
    const catalogLineItemHtml = catalogLineItemTemplateHtml.content.cloneNode(true);

    const nameHtml = catalogLineItemHtml.querySelector('.catalog-line-item-name');
    const creatorHtml = catalogLineItemHtml.querySelector('.catalog-line-item-creator');
    const creationDateHtml = catalogLineItemHtml.querySelector('.catalog-line-item-creation-date');

    nameHtml.textContent = name;
    creatorHtml.textContent = creator;
    creationDateHtml.textContent = creationDate;

    catalogLineItemsHtml.appendChild(catalogLineItemHtml);
}

for (let i = 0; i < itemsPerPage; i++) {
    const item = items[i];
    if (!item) break;

    createCatalogLineItem(item.name, item.creator, item.creationDate);
}
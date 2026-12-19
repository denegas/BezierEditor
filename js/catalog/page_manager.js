import * as historiesLoader from './histories_loader.js';

const catalogLineItemsHtml = document.querySelector('.catalog-line-items');
const catalogLineItemTemplateHtml = document.querySelector('#catalog-line-item-template');
const catalogFootbarNextHtml = document.querySelector('.catalog-footbar-next');
const catalogFootbarPreviousHtml = document.querySelector('.catalog-footbar-previous');

const DEFAULT_ITEMS = 10;
const DEFAULT_PAGE = 1;

const catalogLineItems = [];

let urlParams = new URLSearchParams(window.location.search);
let itemsPerPage = 0;
let currentPage = 0;
let historiesLimit = 0;
let historiesOffset = 0;

function paramToInt(paramName, defaultValue) {
    const paramString = urlParams.get(paramName);

    let value = parseInt(paramString);
    value = Number.isFinite(value) ? value : defaultValue;
    value = value > 0 ? value : defaultValue;

    return value;
}

function updateParams() {
    itemsPerPage = paramToInt('items', DEFAULT_ITEMS);
    currentPage = paramToInt('page', DEFAULT_PAGE);
    historiesLimit = itemsPerPage;
    historiesOffset = itemsPerPage * (currentPage - 1);
}

function createCatalogLineItem(item) {
    const title = item.title;
    const creator = item.creator;
    const creationDate = item.creationDate;

    const fragment = catalogLineItemTemplateHtml.content.cloneNode(true);
    const catalogLineItemHtml = fragment.querySelector('.catalog-line-item');

    const nameHtml = catalogLineItemHtml.querySelector('.catalog-line-item-name');
    const creatorHtml = catalogLineItemHtml.querySelector('.catalog-line-item-creator');
    const creationDateHtml = catalogLineItemHtml.querySelector('.catalog-line-item-creation-date');

    nameHtml.textContent = title;
    creatorHtml.textContent = creator;
    creationDateHtml.textContent = creationDate;

    catalogLineItemsHtml.appendChild(catalogLineItemHtml);
    catalogLineItems.push(catalogLineItemHtml);
}

function createAllCatalogLineItems(items) {
    items.forEach(item => {
        createCatalogLineItem(item);
    });
}

function changeParams(items, page) {
    const url = new URL(window.location.href);

    url.searchParams.set('items', items);
    url.searchParams.set('page', page);

    history.pushState({}, '', url);
    urlParams = new URLSearchParams(window.location.search);
}

async function updatePage() {
    catalogLineItems.forEach(catalogLineItemHtml => {
        catalogLineItemHtml.remove();
    });
    catalogLineItems.length = 0;

    updateParams();
    const items = await historiesLoader.loadItems(historiesLimit, historiesOffset);
    createAllCatalogLineItems(items);
}

catalogFootbarNextHtml.addEventListener('pointerdown', (event) => {
    changeParams(itemsPerPage, currentPage + 1);
    updatePage();
})

catalogFootbarPreviousHtml.addEventListener('pointerdown', (event) => {
    if (currentPage == 1) return;
    changeParams(itemsPerPage, currentPage - 1);
    updatePage();
})

updatePage();
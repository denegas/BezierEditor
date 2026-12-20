import * as historiesLoader from './histories_loader.js';

const catalogLineItemsHtml = document.querySelector('.catalog-line-items');
const catalogLineItemTemplateHtml = document.querySelector('#catalog-line-item-template');
const catalogFootbarNextHtml = document.querySelector('.catalog-footbar-next');
const catalogFootbarBackHtml = document.querySelector('.catalog-footbar-back');
const catalogFootbarFirstHtml = document.querySelector('.catalog-footbar-first');
const catalogFootbarLastHtml = document.querySelector('.catalog-footbar-last');

const DEFAULT_ITEMS = 10;
const DEFAULT_PAGE = 1;
const MAX_PAGES_DISPLAYED = 3;

const catalogLineItems = [];
const catalogFootbarPages = [];

let urlParams = new URLSearchParams(window.location.search);

let itemsPerPage = 0;
let currentPage = 0;

let historiesLimit = 0;
let historiesOffset = 0;

let historiesTotal = 0;
let pagesTotal = 0;

let updatePageFetching = false;

function paramToInt(paramName, defaultValue) {
    const paramString = urlParams.get(paramName);

    let value = parseInt(paramString);
    value = Number.isFinite(value) ? value : defaultValue;
    value = value > 0 ? value : defaultValue;

    return value;
}

function updateParams() {
    urlParams = new URLSearchParams(window.location.search);

    itemsPerPage = paramToInt('items', DEFAULT_ITEMS);
    currentPage = paramToInt('page', DEFAULT_PAGE);
    historiesLimit = itemsPerPage;
    historiesOffset = itemsPerPage * (currentPage - 1);
}

function updateTotalPages() {
    pagesTotal = Math.ceil(historiesTotal / itemsPerPage);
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

function removeCatalogLineItems() {
    catalogLineItems.forEach(catalogLineItemHtml => {
        catalogLineItemHtml.remove();
    });
    catalogLineItems.length = 0;
}

function createAllCatalogLineItems(items) {
    items.forEach(item => {
        createCatalogLineItem(item);
    });
}

function changeUrlParams(items, page) {
    const url = new URL(window.location.href);

    url.searchParams.set('items', items);
    url.searchParams.set('page', page);

    history.pushState({}, '', url);
}

async function updatePage() {
    if (updatePageFetching) return;
    updatePageFetching = true;

    removeCatalogLineItems();
    updateParams();

    const items = await historiesLoader.loadItems(historiesLimit, historiesOffset);
    createAllCatalogLineItems(items);

    updatePageFetching = false;
}

catalogFootbarNextHtml.addEventListener('pointerdown', (event) => {
    if (currentPage + 1 > pagesTotal) return;
    changeUrlParams(itemsPerPage, currentPage + 1);
    updatePage();
})

catalogFootbarBackHtml.addEventListener('pointerdown', (event) => {
    if (currentPage - 1 <= 0) return;
    changeUrlParams(itemsPerPage, currentPage - 1);
    updatePage();
})

catalogFootbarFirstHtml.addEventListener('pointerdown', (event) => {
    changeUrlParams(itemsPerPage, 1);
    updatePage();
})

catalogFootbarLastHtml.addEventListener('pointerdown', (event) => {
    changeUrlParams(itemsPerPage, pagesTotal);
    updatePage();
})

window.addEventListener('popstate', (event) => {
    updatePage();
})

updatePage();

historiesTotal = await historiesLoader.fetchAndLog(historiesLoader.fakeFetchHistoriesTotal);
updateTotalPages();
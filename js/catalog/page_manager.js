import * as historiesLoader from './histories_loader.js';

const catalogLineItemsHtml = document.querySelector('.catalog-line-items');
const catalogLineItemTemplateHtml = document.querySelector('#catalog-line-item-template');

const DEFAULT_ITEMS = 10;
const DEFAULT_PAGE = 1;

const catalogLineItems = [];

let urlParams = new URLSearchParams(window.location.search);

export let pagesTotal = 0;
export let itemsPerPage = 0;
export let currentPage = 0;

let historiesLimit = 0;
let historiesOffset = 0;

let historiesTotal = 0;

let updatePageFetching = false;

function paramToInt(paramName, defaultValue) {
    const paramString = urlParams.get(paramName);

    let value = parseInt(paramString);
    value = Number.isFinite(value) ? value : defaultValue;
    value = value > 0 ? value : defaultValue;

    return value;
}

function assignUrlParams() {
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

export function updateUrlParams(items, page) {
    const url = new URL(window.location.href);

    url.searchParams.set('items', items);
    url.searchParams.set('page', page);

    history.pushState({}, '', url);
}

export async function updatePage() {
    if (updatePageFetching) return;
    updatePageFetching = true;

    removeCatalogLineItems();
    assignUrlParams();

    const items = await historiesLoader.loadItems(historiesLimit, historiesOffset);
    createAllCatalogLineItems(items);

    updatePageFetching = false;
}

export async function updatePageWithParams(items, page) {
    updateUrlParams(items, page);
    updatePage();
}

export async function updatePageWithItemsParam(items) {
    updatePageWithParams(items, currentPage);
}

export async function updatePageWithPageParam(page) {
    updatePageWithParams(itemsPerPage, page);
}

window.addEventListener('popstate', (event) => {
    updatePage();
})

updatePage();

historiesTotal = await historiesLoader.fetchAndLog(historiesLoader.fakeFetchHistoriesTotal);
updateTotalPages();
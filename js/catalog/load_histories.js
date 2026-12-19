const catalogHtml = document.querySelector('.catalog');
const catalogLineItemsHtml = document.querySelector('.catalog-line-items');
const catalogLineItemTemplateHtml = document.querySelector('#catalog-line-item-template');

const API_BASE = 'http://127.0.0.1:5500'; // LiveServer address
const HISTORIES_ENDPOINT = '/histories';
const USERS_ENDPOINT = '/users';
const DEFAULT_AMOUNT = 10;
const DEFAULT_PAGE = 1;
const urlParams = new URLSearchParams(window.location.search);
const items = [];

export let itemsAmount = 0;
export let currentPage = 0;
let historiesLimit = 0;
let historiesOffset = 0;

// Fakes
const FAKE_HISTORIES_AMOUNT = 40;
const fakeUsers = [];
const fakeHistories = [];

function createFakeUser(id) {
    return {
        name: `Obamabinladen${id + 1}`,
        email: 'obamabest@america.com',
        id: id,
    }
}

function createFakeHistory(id, userId) {
    return {
        id: id,
        graph: null,
        userId: userId,
        title: `Cubic ${id + 1}`,
        createdAt: '2026-12-11T14:30:00Z',
    }
}

async function fakeFetchHistories() {
    return await fakeHistories.slice(historiesOffset, historiesOffset + historiesLimit);
}

async function fakeFetchUser(id) {
    return await fakeUsers[id];
}

for (let i = 0; i < FAKE_HISTORIES_AMOUNT; i++) {
    fakeUsers.push(createFakeUser(i));
    fakeHistories.push(createFakeHistory(i, i));
}
// Fakes end

function toDDMMYYYY(isoString) {
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return ''; // invalid input guard

    return new Intl.DateTimeFormat('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
    }).format(d).replaceAll('/', '-');
}

function paramToInt(paramName, defaultValue) {
    const paramString = urlParams.get(paramName);
    let value = parseInt(paramString);
    value = Number.isFinite(value) ? value : defaultValue;

    return Math.max(value, 1);
}

function createCatalogLineItem(item) {
    const title = item.title;
    const creator = item.creator;
    const creationDate = item.creationDate;

    const catalogLineItemHtml = catalogLineItemTemplateHtml.content.cloneNode(true);

    const nameHtml = catalogLineItemHtml.querySelector('.catalog-line-item-name');
    const creatorHtml = catalogLineItemHtml.querySelector('.catalog-line-item-creator');
    const creationDateHtml = catalogLineItemHtml.querySelector('.catalog-line-item-creation-date');

    nameHtml.textContent = title;
    creatorHtml.textContent = creator;
    creationDateHtml.textContent = creationDate;

    catalogLineItemsHtml.appendChild(catalogLineItemHtml);
}

async function fetchHistories() {
    const url = `${API_BASE}${HISTORIES_ENDPOINT}?limit=${historiesLimit}&offset=${historiesOffset}`;
    const res = await fetch(url, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
        }
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    return await res.json();
}

async function fetchUser(id) {
    const url = `${API_BASE}${USERS_ENDPOINT}${id}`;
    const res = await fetch(url, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
        }
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    return await res.json();
}

function createItem(history, user) {
    return { title: history.title, creator: user.name, creationDate: toDDMMYYYY(history.createdAt) };
}

export async function loadItems() {
    itemsAmount = paramToInt('amount', DEFAULT_AMOUNT);
    currentPage = paramToInt('page', DEFAULT_PAGE);
    historiesLimit = itemsAmount;
    historiesOffset = itemsAmount * (currentPage - 1);
    
    // replace fetchHistories with fakeFetchHistories or vice-versa
    const histories = await fakeFetchHistories();

    histories.forEach(async history => {
        // replace fetchUser with fakeFetchUser or vice-versa
        const userId = await fakeFetchUser(history.userId);
        const item = createItem(history, userId);
        createCatalogLineItem(item);
    });
}

loadItems();
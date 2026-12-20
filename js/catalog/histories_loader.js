const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

const API_BASE = 'http://127.0.0.1:5500'; // LiveServer address
const HISTORIES_ENDPOINT = '/histories';
const USERS_ENDPOINT = '/users';

let historiesLimit = 0;
let historiesOffset = 0;

// Fakes
const FAKE_FETCH_HISTORIES_DELAY_MS = 0;
const FAKE_FETCH_USER_DELAY_MS = 0;
const FAKE_FETCH_HISTORIES_TOTAL_DELAY_MS = 0;

const FAKE_HISTORIES_TOTAL = 40;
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
    await delay(FAKE_FETCH_HISTORIES_DELAY_MS);
    return await fakeHistories.slice(historiesOffset, historiesOffset + historiesLimit);
}

async function fakeFetchUser(id) {
    await delay(FAKE_FETCH_USER_DELAY_MS);
    return await fakeUsers[id];
}

export async function fakeFetchHistoriesTotal() {
    await delay(FAKE_FETCH_HISTORIES_TOTAL_DELAY_MS);
    return await fakeHistories.length;
}

for (let i = 0; i < FAKE_HISTORIES_TOTAL; i++) {
    fakeUsers.push(createFakeUser(i));
    fakeHistories.push(createFakeHistory(i, i));
}
// Fakes end

export async function fetchAndLog(fn, ...args) {
    const start = performance.now();
    // console.log(`fetchAndLog: '${fn.name}' start`);

    const result = await fn(args);

    const elapsedMs = performance.now() - start;
    console.log(`fetchAndLog: '${fn.name}' finish: ${elapsedMs}ms`);

    return result;
}

function toDDMMYYYY(isoString) {
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return ''; // invalid input guard

    return new Intl.DateTimeFormat('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
    }).format(d).replaceAll('/', '-');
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

export async function fetchHistoriesTotal() {
    const url = `${API_BASE}${HISTORIES_ENDPOINT}idk`;
    const res = await fetch(url, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
        }
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    return await res.json();
}

function createItem(historyGr, user) {
    return { title: historyGr.title, creator: user.name, creationDate: toDDMMYYYY(historyGr.createdAt) };
}

export async function loadItems(limit, offset) {
    historiesLimit = limit;
    historiesOffset = offset;

    // replace fetchHistories with fakeFetchHistories or vice-versa
    const histories = await fetchAndLog(fakeFetchHistories);
    const items = [];

    for (let i = 0; i < histories.length; i++) {
        const historyGr = histories[i];
        // replace fetchUser with fakeFetchUser or vice-versa
        const userId = await fetchAndLog(fakeFetchUser, historyGr.userId);
        const item = createItem(historyGr, userId);

        items.push(item);
    }

    return items;
}
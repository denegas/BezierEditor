const API_BASE = 'http://127.0.0.1:5500'; // LiveServer address
const HISTORIES_ENDPOINT = '/histories';
const USERS_ENDPOINT = '/users';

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

function createItem(historyG, user) {
    return { title: historyG.title, creator: user.name, creationDate: toDDMMYYYY(historyG.createdAt) };
}

export async function loadItems(limit, offset) {
    historiesLimit = limit;
    historiesOffset = offset;
    
    // replace fetchHistories with fakeFetchHistories or vice-versa
    const histories = await fakeFetchHistories();
    const items = [];

    for (let i = 0; i < histories.length; i++) {
        const historyG = histories[i];
        // replace fetchUser with fakeFetchUser or vice-versa
        const userId = await fakeFetchUser(historyG.userId);
        const item = createItem(historyG, userId);
        
        items.push(item);
    }

    return items;
}
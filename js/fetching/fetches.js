const API_BASE = 'http://127.0.0.1:5500'; // LiveServer address
const HISTORIES_ENDPOINT = '/histories';
const USERS_ENDPOINT = '/users';
const REGISTER_ENDPOINT = '/register';
const LOGIN_ENDPOINT = '/login';

/**
 * fetch and log how much time it took to process
 * @param {*} fn fetch function
 * @param  {...any} args arguments for the function
 * @returns fetch function's response
 */
export async function fetchAndLog(fn, ...args) {
    const start = performance.now();
    // console.info(`fetchAndLog: '${fn.name}' start`);

    const result = await fn(...args);

    const elapsedMs = performance.now() - start;
    console.info(`fetchAndLog: '${fn.name}' finish: ${elapsedMs}ms`);

    return result;
}

/**
 * /histories
 * @param {*} offset offset=value
 * @param {*} limit limit=value
 * @returns PageResponse
 */
export async function fetchPageResponse(limit, offset) {
    const url = `${API_BASE}${HISTORIES_ENDPOINT}?limit=${limit}&offset=${offset}`;
    const res = await fetch(url, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
        }
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    return await res.json();
}

/**
 * /users
 * @param {*} id {userId}
 * @returns UserResponse
 */
export async function fetchUserResponse(id) {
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

/**
 * /register
 * @param {*} user
 */
export async function fetchUserRequest(user) {
    const url = `${API_BASE}${REGISTER_ENDPOINT}`;
    const res = await fetch(url, {
        method: 'POST',
        headers: {
            'ContentType': 'application/json',
        },
        body: JSON.stringify(user),
    })
}
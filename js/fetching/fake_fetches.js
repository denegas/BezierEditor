import * as fakeDatabase from './fake_database.js';

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms)); //

export async function fetchUser(id) {
    const user = fakeDatabase.users[id];
    
    await delay(100);

    return user;
}
import * as fakeDatabase from './fake_database.js';

// in ms
const DEFAULT_DELAY = 100;
const USER_RESPONSE_DELAY = DEFAULT_DELAY + 0;
const USER_REQUEST_DELAY = DEFAULT_DELAY + 0;

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms)); //

export async function fetchUserResponse(id) {
  const user = fakeDatabase.users[id];

  await delay(USER_RESPONSE_DELAY);

  return user;
}

export async function fetchUserRequest(user) {
  fakeDatabase.addUser(user);

  await delay(USER_REQUEST_DELAY);
}
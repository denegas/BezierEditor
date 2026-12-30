const USER_COUNT = 100;
let userIdCount = 0;
export const users = [];

function createUser() {
    const id = userIdCount;
    const username = `obamabinladen${id}`;
    const email = `obama${id}_bin@laden.com`;

    const user = {
        id: id,
        username: username,
        email: email,
    }

    return user;
}

export function addUser(user) {
    userIdCount++;
    users.push(user);
}

function createUsers() {
    for (let i = 0; i < USER_COUNT; i++) {
        const user = createUser();
        addUser(user);
    }
}

createUsers();
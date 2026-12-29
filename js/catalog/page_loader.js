let historiesLimit;
let historiesOffset;

function toDDMMYYYY(isoString) {
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return ''; // invalid input guard

    return new Intl.DateTimeFormat('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
    }).format(d).replaceAll('/', '-');
}

function createItem(historyGr, user) {
    return { title: historyGr.title, creator: user.name, creationDate: toDDMMYYYY(historyGr.createdAt) };
}

export async function loadItems(limit, offset) {
    historiesLimit = limit;
    historiesOffset = offset;

    // replace fetchPage with fakeFetchPage or vice-versa
    const pageResponse = await fetchAndLog(fakeFetchPage, historiesLimit, historiesOffset);
    const histories = pageResponse.content;
    const items = [];

    for (let i = 0; i < histories.length; i++) {
        const historyGr = histories[i];
        // replace fetchUser with fakeFetchUser or vice-versa
        const userId = historyGr.id;
        const userResponse = await fetchAndLog(fakeFetchUser, userId);
        const item = createItem(historyGr, userResponse);

        items.push(item);
    }

    return items;
}
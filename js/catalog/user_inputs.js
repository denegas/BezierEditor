import * as pageManager from './page_manager.js';

const catalogFootbarNextHtml = document.querySelector('.catalog-footbar-next');
const catalogFootbarBackHtml = document.querySelector('.catalog-footbar-back');
const catalogFootbarFirstHtml = document.querySelector('.catalog-footbar-first');
const catalogFootbarLastHtml = document.querySelector('.catalog-footbar-last');
const catalogFootbarPagesHtml = document.querySelector('.catalog-footbar-pages');

const PAGE_BUTTONS_LIMIT = 3;
const pageButtons = [];

let selectedPageButton = null;

function selectPageButton(pageButton) {
    if (selectedPageButton) {
        selectedPageButton.html.classList.remove('catalog-footbar-page-button-selected');
        selectedPageButton = null;
    }
    if (pageButton === null) return;

    const pageButtonHtml = pageButton.html;
    pageButtonHtml.classList.add('catalog-footbar-page-button-selected');

    selectedPageButton = pageButton;
}

function onPageButtonClick(event, pageButton) {
    pageManager.updatePageWithPageParam(pageButton.pageNumber);
}

function createPageButton(pageNumber) {
    const pageButtonHtml = document.createElement('button');
    pageButtonHtml.textContent = pageNumber;
    pageButtonHtml.classList.add('catalog-footbar-page-button');
    catalogFootbarPagesHtml.appendChild(pageButtonHtml);

    const pageButton = {
        html: pageButtonHtml,
        pageNumber: pageNumber,
    }

    pageButtons.push(pageButton);
    pageButtonHtml.addEventListener('pointerdown', (event) => onPageButtonClick(event, pageButton));

    if (pageNumber == pageManager.currentPage) {
        selectPageButton(pageButton);
    }
}

function removePageButton(pageButton) {
    const pageButtonHtml = pageButton.html;
    const i = pageButtons.indexOf(pageButton);

    pageButtons.splice(i, 1);
    pageButtonHtml.remove();
}

function createInbetweenElement() {
    const inbetweenHtml = document.createElement('span');

    inbetweenHtml.classList.add('catalog-footbar-page-inbetween');
    inbetweenHtml.textContent = '...';
    catalogFootbarPagesHtml.appendChild(inbetweenHtml);
}

const PGC_INBETWEEN_LENGTH_MIN = 2;
const PGC_HIDE_AMOUNT_MIN = 1;
const PGC_BORDER_MIN = 1;

/**
 * ![diagram](https://c.tenor.com/LOrC1FwduFsAAAAC/tenor.gif)
 * function priorities: hideAmount > inbetweenLength > border. less important values may be changed inside the function depending on count and number.
 * @param {*} count - pages count.
 * @param {*} number - selected page.
 * @param {*} hideAmount - how many numbers to hide either from one or both sides.
 * @param {*} inbetweenLength - how many numbers to show inbetween.
 * @param {*} border - how many extreme numbers (smallest and biggest) to show at each end.
 */
function pageRangeClamping(count, number, hideAmount = PGC_HIDE_AMOUNT_MIN, inbetweenLength = PGC_INBETWEEN_LENGTH_MIN, border = PGC_BORDER_MIN) {
    const order = [];

    count = 10;
    number = 2;

    if (count < 6) {
        for (let i = 0; i < count; i++) {
            order[i] = i + 1;
        }
    }
    else {
        hideAmount = Math.max(PGC_HIDE_AMOUNT_MIN, hideAmount);
        inbetweenLength = Math.max(PGC_INBETWEEN_LENGTH_MIN, inbetweenLength);
        border = Math.max(PGC_BORDER_MIN, border);

        const min = hideAmount + border;
        const fullLength = inbetweenLength + border * 2;

        if (number <= min) {
            for (let i = 0; i < inbetweenLength; i++) {
                order[i + border] = i + border + 1;
            }
        }
        else if (number > min && number <= count - min) {
            const maxStart = count - hideAmount - inbetweenLength;
            const numberToUse = Math.min(maxStart, number);

            for (let i = 0; i < inbetweenLength; i++) {
                order[i + border] = numberToUse + i;
            }
        }
        else if (number > count - min) {
            for (let i = 0; i < inbetweenLength; i++) {
                const index = inbetweenLength - i;

                order[i + border] = count - index;
            }
        }

        order[0] = 1;
        order[fullLength - 1] = count;
    }

    console.log(order);
}

function createAllPageButtons() {
    pageRangeClamping();
}

createAllPageButtons();

catalogFootbarNextHtml.addEventListener('pointerdown', (event) => {
    const newPage = pageManager.currentPage + 1;
    if (newPage > pageManager.pagesTotal) return;

    pageManager.updatePageWithPageParam(newPage);
})

catalogFootbarBackHtml.addEventListener('pointerdown', (event) => {
    const newPage = pageManager.currentPage - 1;
    if (newPage <= 0) return;

    pageManager.updatePageWithPageParam(newPage);
})

catalogFootbarFirstHtml.addEventListener('pointerdown', (event) => {
    const newPage = 1;
    pageManager.updatePageWithPageParam(newPage);
})

catalogFootbarLastHtml.addEventListener('pointerdown', (event) => {
    const newPage = pageManager.pagesTotal;
    pageManager.updatePageWithPageParam(newPage);
})

window.addEventListener('catalog:pageupdate', (event) => {
    const items = event.detail.items;
    const page = event.detail.page;
    let currentPageButton;

    for (let i = 0; i < pageButtons.length; i++) {
        const pageButton = pageButtons[i];

        if (pageButton.pageNumber === page) {
            currentPageButton = pageButton;
            break;
        }
    }

    if (currentPageButton) {
        selectPageButton(currentPageButton);
    }
    else {
        selectPageButton(null);
    }
})
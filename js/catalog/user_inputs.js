import * as pageManager from './page_manager.js';
import * as algorithms from './algorithms.js';

const catalogFootbarNextHtml = document.querySelector('.catalog-footbar-next');
const catalogFootbarBackHtml = document.querySelector('.catalog-footbar-back');
const catalogFootbarFirstHtml = document.querySelector('.catalog-footbar-first');
const catalogFootbarLastHtml = document.querySelector('.catalog-footbar-last');
const catalogFootbarPagesHtml = document.querySelector('.catalog-footbar-pages');

const PAGE_BUTTONS_LIMIT = 3;
const pageButtons = [];
const inbetweenElements = [];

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

function removePageButtons() {
    pageButtons.forEach(pageButton => {
        const pageButtonHtml = pageButton.html;
        pageButtonHtml.remove();
    });

    pageButtons.length = 0;
}

function createInbetweenElement() {
    const inbetweenHtml = document.createElement('span');

    inbetweenHtml.classList.add('catalog-footbar-page-inbetween');
    inbetweenHtml.textContent = '...';
    catalogFootbarPagesHtml.appendChild(inbetweenHtml);

    inbetweenElements.push(inbetweenHtml);
}

function removeInbetweenElements() {
    inbetweenElements.forEach(inbetweenElement => {
        inbetweenElement.remove();
    })

    inbetweenElements.length = 0;
}

function createAllPageButtons() {
    const pageButtonsOrder = algorithms.pageRangeClamping(pageManager.pagesTotal, pageManager.currentPage);

    for (let i = 0; i < pageButtonsOrder.length; i++) {
        const number = pageButtonsOrder[i];

        if (number > 0) {
            createPageButton(number);
        }
        else if (number === -1) {
            createInbetweenElement();
        }
    }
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

    removePageButtons();
    removeInbetweenElements();

    createAllPageButtons();

    // let currentPageButton;

    // for (let i = 0; i < pageButtons.length; i++) {
    //     const pageButton = pageButtons[i];

    //     if (pageButton.pageNumber === page) {
    //         currentPageButton = pageButton;
    //         break;
    //     }
    // }

    // if (currentPageButton) {
    //     selectPageButton(currentPageButton);
    // }
    // else {
    //     selectPageButton(null);
    // }
})
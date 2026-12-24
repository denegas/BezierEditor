import * as algorithms from './algorithms.js';

const catalogFootbarPagesHtml = document.querySelector('.catalog-footbar-pages');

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

function createPageButton(pageNumber, currentPage, inputFn) {
    const pageButtonHtml = document.createElement('button');
    pageButtonHtml.textContent = pageNumber;
    pageButtonHtml.classList.add('catalog-footbar-page-button');
    catalogFootbarPagesHtml.appendChild(pageButtonHtml);

    const pageButton = {
        html: pageButtonHtml,
        pageNumber: pageNumber,
    }

    pageButtons.push(pageButton);
    pageButtonHtml.addEventListener('pointerdown', () => inputFn(pageButton));

    if (pageNumber == currentPage) {
        selectPageButton(pageButton);
    }
}

function createInbetweenElement(inputFn) {
    const inbetweenHtml = document.createElement('input');

    inbetweenHtml.classList.add('catalog-footbar-page-inbetween');
    inbetweenHtml.placeholder = '...';
    catalogFootbarPagesHtml.appendChild(inbetweenHtml);

    inbetweenElements.push(inbetweenHtml);

    inbetweenHtml.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            const value = inbetweenHtml.value;

            inputFn(value);
        }
    })
    inbetweenHtml.addEventListener('blur', (event) => {
        inbetweenHtml.value = '';
    })
}

function removePageButtons() {
    pageButtons.forEach(pageButton => {
        const pageButtonHtml = pageButton.html;
        pageButtonHtml.remove();
    });

    pageButtons.length = 0;
}

function removeInbetweenElements() {
    inbetweenElements.forEach(inbetweenElement => {
        inbetweenElement.remove();
    })

    inbetweenElements.length = 0;
}

export function createAllPageButtons(pagesTotal, currentPage, pageButtonFn, inbetweenElementFn) {
    const pageButtonsOrder = algorithms.pageRangeClamping(pagesTotal, currentPage);

    for (let i = 0; i < pageButtonsOrder.length; i++) {
        const number = pageButtonsOrder[i];

        if (number > 0) {
            createPageButton(number, currentPage, pageButtonFn);
        }
        else if (number === -1) {
            createInbetweenElement(inbetweenElementFn);
        }
    }
}

export function removeAllPageButtons() {
    removePageButtons();
    removeInbetweenElements();
}
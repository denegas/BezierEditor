import * as pageManager from './page_manager.js';

const catalogFootbarNextHtml = document.querySelector('.catalog-footbar-next');
const catalogFootbarBackHtml = document.querySelector('.catalog-footbar-back');
const catalogFootbarFirstHtml = document.querySelector('.catalog-footbar-first');
const catalogFootbarLastHtml = document.querySelector('.catalog-footbar-last');
const catalogFootbarPagesHtml = document.querySelector('.catalog-footbar-pages');

const MAX_PAGES_DISPLAYED = 3;
const pageButtons = [];

let selectedPageButton = null;

function selectPageButton(pageButton) {
    if (selectedPageButton) {
        selectedPageButton.html.classList.remove('catalog-footbar-page-button-selected');
        selectedPageButton = null;
    }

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

    return pageButton;
}

function createAllPageButtons() {
    for (let i = 0; i < pageManager.pagesTotal; i++) {
        const pageNumber = i + 1;
        const pageButton = createPageButton(pageNumber);

        if (pageNumber == pageManager.currentPage) {
            selectPageButton(pageButton);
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
    let currentPageButton;

    for (let i = 0; i < pageButtons.length; i++) {
        const pageButton = pageButtons[i];
        if (pageButton.pageNumber !== page) continue
        
        currentPageButton = pageButton;
        break;
    }
    
    selectPageButton(currentPageButton);
})
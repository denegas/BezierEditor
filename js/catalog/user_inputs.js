import * as pageManager from './page_manager.js';
import * as pageButtons from './page_buttons.js';

const catalogFootbarNextHtml = document.querySelector('.catalog-footbar-next');
const catalogFootbarBackHtml = document.querySelector('.catalog-footbar-back');
const catalogFootbarFirstHtml = document.querySelector('.catalog-footbar-first');
const catalogFootbarLastHtml = document.querySelector('.catalog-footbar-last');

function onPageButtonClick(pageButton) {
    pageManager.updatePageWithPageParam(pageButton.pageNumber);
}

function onInbetweenElementClick(value) {
    const pageNumber = parseInt(value);
    if (Number.isNaN(pageNumber)) return;

    pageManager.updatePageWithPageParam(pageNumber);
}

function createAllPageButtons() {
    pageButtons.createAllPageButtons(pageManager.pagesTotal, pageManager.currentPage, onPageButtonClick, onInbetweenElementClick);
}

function updatePageButtons() {
    pageButtons.removeAllPageButtons();
    createAllPageButtons();
}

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

    updatePageButtons();
})

createAllPageButtons();
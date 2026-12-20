import * as pageMananger from './page_manager.js';

const catalogFootbarNextHtml = document.querySelector('.catalog-footbar-next');
const catalogFootbarBackHtml = document.querySelector('.catalog-footbar-back');
const catalogFootbarFirstHtml = document.querySelector('.catalog-footbar-first');
const catalogFootbarLastHtml = document.querySelector('.catalog-footbar-last');

const MAX_PAGES_DISPLAYED = 3;

const catalogFootbarPages = [];

function changeUrlParams(items, page) {
    const url = new URL(window.location.href);

    url.searchParams.set('items', items);
    url.searchParams.set('page', page);

    history.pushState({}, '', url);
}

catalogFootbarNextHtml.addEventListener('pointerdown', (event) => {
    if (pageMananger.currentPage + 1 > pageMananger.pagesTotal) return;
    changeUrlParams(pageMananger.itemsPerPage, pageMananger.currentPage + 1);
    pageMananger.updatePage();
})

catalogFootbarBackHtml.addEventListener('pointerdown', (event) => {
    if (pageMananger.currentPage - 1 <= 0) return;
    changeUrlParams(pageMananger.itemsPerPage, pageMananger.currentPage - 1);
    pageMananger.updatePage();
})

catalogFootbarFirstHtml.addEventListener('pointerdown', (event) => {
    changeUrlParams(pageMananger.itemsPerPage, 1);
    pageMananger.updatePage();
})

catalogFootbarLastHtml.addEventListener('pointerdown', (event) => {
    changeUrlParams(pageMananger.itemsPerPage, pageMananger.pagesTotal);
    pageMananger.updatePage();
})
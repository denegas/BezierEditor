import * as pageManager from './page_manager.js';

const catalogFootbarNextHtml = document.querySelector('.catalog-footbar-next');
const catalogFootbarBackHtml = document.querySelector('.catalog-footbar-back');
const catalogFootbarFirstHtml = document.querySelector('.catalog-footbar-first');
const catalogFootbarLastHtml = document.querySelector('.catalog-footbar-last');
const catalogFootbarPagesHtml = document.querySelector('.catalog-footbar-pages');

const MAX_PAGES_DISPLAYED = 3;
const catalogFootbarPages = [];

function onCatalogFootbarPagesButtonClick(event) {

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

catalogFootbarPagesHtml.querySelectorAll('.catalog-footbar-pages-button').forEach(button => {
    button.addEventListener('pointerdown', onCatalogFootbarPagesButtonClick);
});
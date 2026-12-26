const headerPlaceholder = document.getElementById('header-placeholder');

function loadSvgs(root = document) {
  root.querySelectorAll('[data-svg]').forEach(async element => {
    const res = await fetch(element.dataset.svg);
    element.innerHTML = await res.text();
  });
}

fetch('../html/header.html')
    .then(response => {
        if (!response.ok) throw new Error('Header failed to load');
        return response.text();
    })
    .then(html => {
        headerPlaceholder.innerHTML = html;
        loadSvgs(headerPlaceholder);
    })
    .catch(error => console.error(error));

loadSvgs();
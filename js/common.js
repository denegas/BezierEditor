fetch('../html/header.html')
    .then(response => {
        if (!response.ok) throw new Error('Header failed to load');
        return response.text();
    })
    .then(html => {
        document.getElementById('header-placeholder').innerHTML = html;
    })
    .catch(error => console.error(error));
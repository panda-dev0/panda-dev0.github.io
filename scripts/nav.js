document.addEventListener("DOMContentLoaded", function(){
    (function () {
    const buttons = document.querySelectorAll('.navbar-button');
    const pages = document.querySelectorAll('.page');

    function showPage(pageName) {
        pages.forEach(page => {
            page.style.display = page.getAttribute('type') === pageName
                ? 'block'
                : 'none';
        });
    }

    buttons.forEach(button => {
        button.addEventListener('click', function () {
            const targetPage = this.getAttribute('data-page');
            showPage(targetPage);
        });
    });

    const firstButton = document.querySelector('.navbar-button');
    if (firstButton) {
        showPage(firstButton.getAttribute('data-page'));
    }
})();
})
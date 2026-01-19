const fontControls = document.querySelectorAll('.font-size');
const book = document.querySelector('.book');

fontControls.forEach(control => {
    control.addEventListener('click', (event) => {
        event.preventDefault();
        fontControls.forEach(el => {
            el.classList.remove('font-size_active');
        });
        
        control.classList.add('font-size_active');
        const size = control.dataset.size;
        book.classList.remove('book_fs-small', 'book_fs-big');

        if (size) {
            book.classList.add(`book_fs-${size}`);
        }
    });
});
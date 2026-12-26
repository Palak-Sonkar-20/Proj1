document.addEventListener('DOMContentLoaded', function () {
    const list = document.querySelector('#movie-list ul');
    const addForm = document.forms['add-movie'];

    // delete movie
    list.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete')) {
            const li = e.target.parentElement;
            li.remove();
        }
    });

    // add movie
    addForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const input = addForm.querySelector('input[type="text"]');
        const value = input.value.trim();
        if (value === '') return; // don't add empty movies

        // create elements
        const li = document.createElement('li');
        const movieName = document.createElement('span');
        const deleteBtn = document.createElement('span');

        // add text content
        movieName.textContent = value;
        deleteBtn.textContent = 'delete';

        // add classes
        movieName.classList.add('movie-title');
        deleteBtn.classList.add('delete');

        // append to DOM
        li.appendChild(movieName);
        li.appendChild(deleteBtn);
        list.appendChild(li);

        addForm.reset(); // clear the input box
    });
});
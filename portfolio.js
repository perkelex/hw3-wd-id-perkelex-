const form = document.getElementById('project-form');
const tbody = document.querySelector('#projects-table tbody');

const fields = ['name', 'url', 'category', 'date', 'description'];

function setError(field, message) {
    document.getElementById(`project-${field}-error`).textContent = message;
}

function clearErrors() {
    fields.forEach(f => setError(f, ''));
}

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = formData.get('name').trim();
    const url = formData.get('url').trim();
    const category = formData.get('category').trim();
    const date = formData.get('date');
    const description = formData.get('description').trim();

    clearErrors();

    let valid = true;
    if (name.length < 3)                               { setError('name', 'Must be at least 3 characters.'); valid = false; }
    if (!/https?:\/\/.+\.[a-zA-Z]{2,}/.test(url))     { setError('url', 'Must start with http(s):// and have a valid domain.'); valid = false; }
    if (!category)                                     { setError('category', 'Please select a category.'); valid = false; }
    if (!date)                                         { setError('date', 'Please select a release date.'); valid = false; }
    if (description.length < 20)                       { setError('description', 'Must be at least 20 characters.'); valid = false; }

    if (!valid) return;

    addProjectRow({ name, url, category, date, description });
    form.reset();
    clearErrors();
});

form.addEventListener('reset', clearErrors);



function addProjectRow(project) {
    const row = document.createElement('tr');

    const name = document.createElement('td');
    name.textContent = project.name;

    const url = document.createElement('td');
    url.textContent = project.url;

    const category = document.createElement('td');
    category.textContent = project.category;

    const date = document.createElement('td');
    date.textContent = project.date;

    const description = document.createElement('td');
    description.textContent = project.description;

    [name, url, category, date, description].forEach(x => row.appendChild(x));

    tbody.appendChild(row);
}

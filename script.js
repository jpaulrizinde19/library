let myLibrary = [];
const Book = function(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();
}

function addBookToLibrary() {
  const title = document.getElementById('title').value;
  const author = document.getElementById('author').value;
  const pages = document.getElementById('pages').value;
  const read = document.getElementById('read').checked;

  const newBook = new Book(title, author, pages, read);
  myLibrary.push(newBook);

  displayBooks();
  document.getElementById('book-form').reset();
  document.getElementById('book-dialog').close();
}

function displayBooks() {
  const container = document.getElementById('book-container');
  container.innerHTML = '';

  myLibrary.forEach((book) => {
    const card = document.createElement('div');
    card.classList.add('book-card');
    card.dataset.id = book.id;

    const title = document.createElement('p');
    title.textContent = `Title: ${book.title}`;

    const author = document.createElement('p');
    author.textContent = `Author: ${book.author}`;

    const pages = document.createElement('p');
    pages.textContent = `Pages: ${book.pages}`;

    const read = document.createElement('p');
    read.textContent = `Read: ${book.read ? 'Yes' : 'No'}`;

    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.classList.add('remove-btn');

    removeBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      myLibrary = myLibrary.filter(b => b.id !== book.id);
      displayBooks();
    });

    card.addEventListener('click', () => {
      const isVisible = removeBtn.style.display === 'block';
      removeBtn.style.display = isVisible ? 'none' : 'block';
    });

    card.appendChild(title);
    card.appendChild(author);
    card.appendChild(pages);
    card.appendChild(read);
    card.appendChild(removeBtn);
    container.appendChild(card);
  });
}

document.getElementById('book-form').addEventListener('submit', function (event) {
  event.preventDefault();
  addBookToLibrary();
});

document.getElementById('open-dialog').addEventListener('click', () => {
  document.getElementById('book-dialog').showModal();
});

document.getElementById('close-dialog').addEventListener('click', () => {
  document.getElementById('book-dialog').close();
});

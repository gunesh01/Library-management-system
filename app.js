const form = document.getElementById('bookForm');
const title = document.getElementById('title');
const author = document.getElementById('author');
const isbn = document.getElementById('isbn');
const bookList = document.getElementById('bookList');
let books = JSON.parse(localStorage.getItem('books')) || [];

function renderBooks() {
  bookList.innerHTML = '';
  books.forEach((book, idx) => {
    const li = document.createElement('li');
    li.className = 'book-item';
    li.innerHTML = `
      <div>
        <b>${book.title}</b> by ${book.author}<br>
        <small>ISBN: ${book.isbn}</small>
      </div>
      <button class="delete-btn" onclick="deleteBook(${idx})">Delete</button>
    `;
    bookList.appendChild(li);
  });
}

function deleteBook(idx) {
  books.splice(idx, 1);
  localStorage.setItem('books', JSON.stringify(books));
  renderBooks();
}
window.deleteBook = deleteBook;

form.addEventListener('submit', e => {
  e.preventDefault();
  const book = {
    title: title.value,
    author: author.value,
    isbn: isbn.value
  };
  books.push(book);
  localStorage.setItem('books', JSON.stringify(books));
  renderBooks();
  form.reset();
});

renderBooks();

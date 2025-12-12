const LIBRARY = [];
const BOOK_SIZE =
  3 * parseInt(window.getComputedStyle(document.documentElement)["font-size"]) +
  6 +
  10;
const ADD_BTN = document.querySelector(".buttons > .btn");
const ADD_SUB_BTN = document.querySelector(".add-book >form > .btn");
const FORM = document.querySelector(".add-book >form");
const ADD_BOOK = document.querySelector(".add-book");
const SHOW_BOOK = document.querySelector(".show-book");
function Book(author, title, nb, read) {
  this.id = crypto.randomUUID();
  this.author = author;
  this.title = title;
  this.nb = nb;
  this.read = read;
  this.bgColor = `rgb(${Math.random() * 255},${Math.random() * 255},${
    Math.random() * 255
  })`;
}

function addBookToLibrary(book) {
  LIBRARY.push(book);
}

ADD_SUB_BTN.addEventListener("click", (e) => {
  e.preventDefault();
  author = FORM.children[1].value;
  title = FORM.children[3].value;
  nb = FORM.children[5].value;
  read = document.querySelector('input[name="read"]:checked').id;
  if (read == "read") read = true;
  else read = false;
  addBook(author, title, nb, read);
  FORM.reset();
  ADD_BOOK.close();
});

ADD_BTN.addEventListener("click", () => {
  ADD_BOOK.show();
});

function addBook(author, title, nb, read) {
  let book = new Book(author, title, nb, read);
  addBookToLibrary(book);
  document.querySelectorAll(".book").forEach((i) => {
    i.remove();
  });
  showBooksInLibrary();
}

Book.prototype.makeBook = function () {
  const BOOK = document.createElement("div");
  BOOK.classList.add("book");
  BOOK.style.backgroundColor = this.bgColor;

  const TITLE = document.createElement("div");
  TITLE.innerHTML = this.title;

  BOOK.appendChild(TITLE);
  BOOK.addEventListener("click", () => {
    data = SHOW_BOOK.children[0].children;
    data[1].textContent = this.author;
    data[3].textContent = this.title;
    data[5].textContent = this.nb;
    data[7].textContent = this.read;
    data[8].addEventListener("click", () => {
      SHOW_BOOK.close();
    });
    data[9].addEventListener("click", () => {
      removeBook(this);
      this.bookNode.remove();
      SHOW_BOOK.close();
    });
    SHOW_BOOK.show();
    data[10].addEventListener("click", () => {
      toggleRead(this);
      data[7].textContent = this.read;
    });
  });
  this.bookNode = BOOK;
  return BOOK;
};
function removeBook(book) {
  let ind = LIBRARY.forEach((i) => {
    if (i.id == book.id) LIBRARY.splice(LIBRARY.indexOf(i), 1);
  });
}

function toggleRead(book) {
  book.read = !book.read;
}

function showBooksInLibrary() {
  const libraryShelves = document.querySelectorAll(".shelf-row");
  const shelfWidth = getComputedStyle(libraryShelves[0]).width;
  LIBRARY.forEach((book) => {
    bookNode = book.makeBook();
    for (let i = 0; i <= libraryShelves.length; i++) {
      let filledSpace = libraryShelves[i].children.length * BOOK_SIZE;
      if (!(filledSpace + BOOK_SIZE > parseInt(shelfWidth))) {
        libraryShelves[i].appendChild(bookNode);
        break;
      }
    }
  });
}
let harryPotter1 = new Book("J. K. Rowling", "Harry Potter 1", 250, true);
let harryPotter2 = new Book("J. K. Rowling", "Harry Potter 2", 275, false);
addBookToLibrary(harryPotter1);
addBookToLibrary(harryPotter2);
showBooksInLibrary();

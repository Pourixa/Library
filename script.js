const LIBRARY = [];
const BOOK_SIZE =
  3 * parseInt(window.getComputedStyle(document.documentElement)["font-size"]) +
  6 +
  10;
const ADD_BTN = document.querySelector(".buttons > .btn");
const ADD_SUB_BTN = document.querySelector(".add-book >form > .btn");
const ADD_CLS_BTN = document.querySelector(".add-book >form >.btn+.btn");
const FORM = document.querySelector(".add-book >form");
const ADD_BOOK = document.querySelector(".add-book");
const SHOW_BOOK = document.querySelector(".show-book");
class Book {
  constructor(author, title, nb, read) {
    this.id = crypto.randomUUID();
    this.author = author;
    this.title = title;
    this.nb = nb;
    this.read = read;
    this.bgColor = `rgb(${Math.random() * 255},${Math.random() * 255},${
      Math.random() * 255
    })`;
  }
  makeBook() {
    const BOOK = document.createElement("div");
    BOOK.classList.add("book");
    BOOK.setAttribute("data-id", this.id);
    BOOK.style.backgroundColor = this.bgColor;

    const TITLE = document.createElement("div");
    TITLE.innerHTML = this.title;
    TITLE.setAttribute("data-id", this.id);

    BOOK.appendChild(TITLE);
    BOOK.addEventListener("click", (e) => {
      const ID = e.target.dataset.id;
      setData(this.author, this.title, this.nb, this.read, ID);
    });
    this.bookNode = BOOK;
    return BOOK;
  }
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

ADD_CLS_BTN.addEventListener("click", (e) => {
  e.preventDefault();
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

function removeBook(id) {
  book = findBook(id);
  LIBRARY.splice(LIBRARY.indexOf(book), 1);
}
function setData(author, title, nb, read, id) {
  {
    data = SHOW_BOOK.children[0].children;
    data[1].textContent = author;
    data[3].textContent = title;
    data[5].textContent = nb;
    data[7].textContent = read;
    data[8].addEventListener("click", () => {
      SHOW_BOOK.close();
    });
    data[9].onclick = function () {
      let book = findBook(id);
      removeBook(book.id);
      book.bookNode.remove();
      SHOW_BOOK.close();
    };
    SHOW_BOOK.show();
    data[10].onclick = function () {
      let book = findBook(id);
      toggleRead(book);
      data[7].textContent = book.read;
    };
  }
}
function toggleRead(book) {
  book.read = !book.read;
}
function findBook(id) {
  let book;
  LIBRARY.forEach((i) => {
    if (i.id == id) {
      book = i;
    }
  });
  return book;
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

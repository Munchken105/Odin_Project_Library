const myLibrary = [];

function Book(title, author, pages, read){

    if(!new.target){
        throw Error("You need to call constructor with new");
    }
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

Book.prototype.readBook = function (){
    this.read = !this.read
}

Book.prototype.info = function (){
    return  `${this.title} by ${this.author}, ${this.pages}, read: ${this.read}`;
}

//add book to the library
function addBookToLibrary(objBook){
    myLibrary.push(objBook);
}

//function that loops through the array and displays each book on the page.
//add the buttons for removing and adding the card
function displayBook(){
    const container = document.querySelector("#cards");
    for (let i = 0; i < myLibrary.length ;i++){
        const currBook = myLibrary[i];
        const div = document.createElement("div");
        const p = document.createElement("p");
        div.className = "card";
        p.textContent = currBook.info();
        p.className = "card-text";
        div.id = currBook.id;

        const removeBtn = document.createElement("button");
        removeBtn.className = "remove-btn";
        removeBtn.textContent = "Remove Book";

        const readBtn = document.createElement("button");
        readBtn.className = "read-btn";
        readBtn.textContent = currBook.read ? "Mark Unread" : "Mark Read";

        div.appendChild(p);
        div.appendChild(readBtn);
        div.appendChild(removeBtn);
        container.appendChild(div);
    }
}

//brute force for now remove item from library list
function removeItemLibrary(id){
    const cardId = document.getElementById(id);
    cardId.remove();
    for(let i = 0; i < myLibrary.length; i++){
        const currBook = myLibrary[i];
        if(id === currBook.id ){
            myLibrary.splice(i, 1);
            break;
        }
    }
}

function toggleReadStatus(id){
    for(let i = 0; i < myLibrary.length; i++){
        const currBook = myLibrary[i];
        if(id === currBook.id ){
            currBook.readBook();
            const card = document.getElementById(id);
            card.querySelector(".card-text").textContent = currBook.info();
            card.querySelector(".readBtn").textContent = book.read ? "Mark unread" : "Mark Read";
            break;
        }
    }
}

function cardsEventListner(){
    const cards = document.querySelector("#cards");
    cards.addEventListener("click", (e) => {
        const removeBtn = e.target.closest(".remove-btn");
        const readBtn = e.target.closest(".readBtn");

        if (!removeBtn && !readBtn) return;

        const card = e.target.closest(".card");
        if (!card) return;

        if (removeBtn) {
            removeItemLibrary(card.id);
        }

        if(readBtn){
            toggleReadStatus(card.id);
        }
    });
}


function main(){
    const book = new Book("Five  Dialogues", "Plato", "156", true);
    addBookToLibrary(book);
    displayBook();
     cardsEventListner();
}

main();






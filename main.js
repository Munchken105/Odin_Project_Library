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
    this.info = function (){
        return `${title} by ${author}, ${pages}, ${read}`
    }
    this.readBook = function(){
        this.read = !this.read
    }
}

//add book to the library
function addBookToLibrary(objBook){
    myLibrary.push(objBook);
}

//function that loops through the array and displays each book on the page.
function displayBook(){
    for (let i = 0; i < myLibrary.length ;i++){
        currBook = myLibrary[i];
        
    }
}






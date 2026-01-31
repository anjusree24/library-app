const myLibrary=[];
function Book(title,author,pages,read){
    this.id=crypto.randomUUID();
    this.title=title;
    this.author=author;
    this.pages=pages;
    this.read=read;
}
function myBookToLibrary(title,author,pages,read){

    const newBook=new Book(title,author,pages,read);
    myLibrary.push(newBook);
}
function displayBooks(){
    const container=document.getElementById("library-container");
    container.innerHTML="";
    myLibrary.forEach((book) => {
        const bookCard=document.createElement("div");
        bookCard.classList.add("book-card");

        bookCard.innerHTML = `
            <h3>${book.title}</h3>
            <p>By: ${book.author}</p>
            <p>Pages: ${book.pages}</p>
            <p>Status: ${book.read ? "Read" : "Not Read Yet"}</p>
        `;
        container.appendChild(bookCard);
    });

}
myBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, false);
myBookToLibrary("Atomic Habits", "James Clear", 320, true);
displayBooks();

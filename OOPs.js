//Create a class "Library". Use attributes bookid, name, author,genre,isAvailableNow. Display the attribute details for 2 objects each
class Library
{

    constructor(book_id,title,year,author,available)
    {
        this.book_id=book_id
        this.title=title
        this.year=year
        this.author=author
        this.available=available

    }
    displaydetails()
    {
        console.log(this.book_id)
        console.log(this.title)
        console.log(this.year)
        console.log(this.author)
        console.log(this.available)
    }
}
 const L1=new Library("101","Harry Potter","1990","J.K.Rowling","True")
L1.displaydetails()
//Class without constructors
//use a function called setter functions : to assign values to the class

class Library
{
    setDetails(book_id,title,year,author,available)
    {
        this.book_id=book_id
        this.title=title
        this.year=year
        this.author=author
        this.available=available
    }

    getDetails()
    {
    console.log(this.book_id)
    console.log(this.title)
    console.log(this.year)
    console.log(this.author)
    console.log(this.available)
    }

/*DisplayDetails()
{
    console.log(this.book_id)
    console.log(this.title)
    console.log(this.year)
    console.log(this.author)
    console.log(this.available)
}*/
}
const L1=new Library()
L1.setDetails("101","Harry Potter","1990","J.K.Rowling","True")
//L1.DisplayDetails()
L1.getDetails()
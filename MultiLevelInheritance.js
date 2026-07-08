class Books
{
    constructor(bookname,author,genre)
    {
        this.bookname=bookname
        this.author=author
        this.genre=genre
    }
    displayBookDetails()
    {
        console.log("Book Details:",this.bookname,this.author,this.genre)

    }
}
class Library extends Books
{
    constructor(book_id,section,bookname,author,genre)
    {
        super(bookname,author,genre)
        this.book_id=book_id
        this.section=section

    }
    displayLibraryDetails()
    {
        super.displayBookDetails()
        console.log("Library Details:",this.book_id,this.section)
    }
}
class Student extends Library
{
        constructor(Student_id,Student_name,book_id,section,bookname,author,genre)
        {
            super(book_id,section,bookname,author,genre)
            this.Student_id=Student_id
            this.Student_name=Student_name

        }
        displayStudentDetails()
        {
            super.displayLibraryDetails()
            console.log("Student Details:",this.Student_id,this.Student_name)
        }
}
const S1=new Student ("101","Maya","111","A1","LifeStory","Ram","Fiction")
    S1.displayStudentDetails()
//Create a class "Library". with attributes bookid, book_name, author,genre.
// Write a display function for attributes.
// Create another class StudentManagement and inherit the data from "Library".
//Add 3 more attributes "student_id","is_borrowed","is_returned".
//Override the display function in "Library" such that: if is_borrowed/is_returned gives true, display"student_id,book_name,author and genre"

class Library
{

    constructor(book_id,book_name,author,genre)
    {
        this.book_id=book_id
        this.book_name=book_name
        this.author=author
        this.genre=genre

    }
    displayDetails()
    {
        console.log(this.book_id)
        console.log(this.book_name)
        console.log(this.author)
        console.log(this.genre)

    }
}

class StudentManagement extends Library
{
constructor(book_id,book_name,author,genre,student_id,is_borrowed,is_returned)
{
     super(book_id,book_name,author,genre)
     this.student_id=student_id
     this.is_borrowed=is_borrowed
     this.is_returned=is_returned
}


displayDetails()
{
    if(this.is_borrowed || this.is_returned)
    {
        console.log("Student ID:",this.student_id)
        console.log("Book Nmae:",this.book_name)
        console.log("Author:",this.author)
        console.log("Genre:",this.genre)

    }
    else
    {
    super.displayDetails()
    
    }

}
}

const S1=new StudentManagement("123","Harry Potter","J.K Rowling","Fantasy",1000,true,false)
S1.displayDetails()
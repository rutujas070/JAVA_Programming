import java.util.*;
class BookInfo{
	String bookName;
	String authorName;
	int bookPrise;

	BookInfo(String bookName,String authorName,int bookPrise){
		this.bookName=bookName;
		this.authorName=authorName;
		this.bookPrise=bookPrise;
		System.out.println("In Constructor");
		System.out.println();
	}
	void getData(){
		System.out.println("Book Name: "+bookName);
		System.out.println("Book Author: "+authorName);
		System.out.println("Book Prise: "+bookPrise);
	}
}
class Seller{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter book name: ");
		String bookName=sc.next();
		System.out.println("Enter book author name: ");
		String authorName=sc.next();
		System.out.println("Enter book prise: ");
		int bookPrise=sc.nextInt();

		BookInfo obj=new BookInfo(bookName,authorName,bookPrise);
		obj.getData();
	}
}


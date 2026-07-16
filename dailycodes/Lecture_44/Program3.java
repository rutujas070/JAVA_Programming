//Exception Handling
import java.util.*;
class UserInput{
	static void input(){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter your Name: ");
		String pName=sc.next();
		System.out.println("Enter your JNo: ");
		int jerNo=sc.nextInt();
		System.out.println("Enter index");
		int index=-1;
		try{
			index=sc.nextInt();
		}catch(InputMismatchException obj){
			System.out.println("Please enter valid index");
			sc.nextInt();
			index=sc.nextInt();
		}

		try{
			System.out.println(pName.charAt(index));
		}catch(ArrayIndexOutOfBoundsException o){
			System.out.println("Handling code 1");
		}catch(StringIndexOutOfBoundsException e){
			System.out.println("Handling code 2");
		}
	}
	public static void main(String[] args){
		System.out.println("Start");
		input();
		System.out.println("End");
	}
}

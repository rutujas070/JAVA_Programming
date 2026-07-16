import java.util.*;
class Ques10{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter the switch number(1 to 5) :");
		int num=sc.nextInt();
		switch(num){
			case 1:
				System.out.println("This is Fan switch");
				break;
			case 2:
				System.out.println("This is yellow light switch");
				break;
			case 3:
				System.out.println("This is Tub light switch");
				break;
			case 4:
				System.out.println("This is Fridge switch");
				break;
			case 5:
				System.out.println("This is Washing Machine switch");
				break;
			default:
				System.out.println("Enter valid input from 1 to 5");
			}
	}
}

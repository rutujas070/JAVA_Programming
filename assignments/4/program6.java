import java.util.*;
class IfDemo{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter the numbr: ");
		int num=sc.nextInt();
		if(num>=18){
			System.out.println("You can able to voting");
		}else if(num<18){
			System.out.println("You not able to voting");
		}else{
			System.out.println("Invalid input");
		}

	}
}

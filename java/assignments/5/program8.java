import java.util.*;
class Ques8{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter First numer: ");
		int num1=sc.nextInt();
		System.out.println("Enter Second number: ");
		int num2=sc.nextInt();
		if(num1>0&&num2>0){
			int num3=(num1*num2)%2;
			switch(num3){
				case 0:
					System.out.println("Even Multiplicaiton");
					break;
				default:
					System.out.println("Odd Multiplicaiton");
			}
		}else if(num1==0||num2==0){
			System.out.println("Enter both number greater than Zero");
		}else{
			System.out.println("Sorry number is negative");
		}
	}
}

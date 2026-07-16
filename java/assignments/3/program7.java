import java.util.*;
class IfDemo{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter Number: ");
		int num=sc.nextInt();
		if(num%2==0 && num%5==0 && num%10==0){
			System.out.println(num+" is a divide by 2,5 and 10.");
		}else{
			System.out.println(num+" is a not divide by 2,5 and 10.");
		}
	}
}


import java.util.*;
class IfDemo{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter Number: ");
		int num=sc.nextInt();
		if(num%7==0){
			System.out.println(num+" is a divide by 7");
		}else{
			System.out.println(num+" is a not divide by 7");
		}
	}
}


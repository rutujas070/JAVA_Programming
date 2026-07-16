import java.util.*;
class IfDemo{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter Number: ");
		int num=sc.nextInt();
		if(num>10){
			System.out.println(num+" is a greater than 10.");
		}else if(num<10){
			System.out.println(num+" is a less than 10.");
		}else{
			System.out.println(num+ "is a 10.");
		}
	}
}


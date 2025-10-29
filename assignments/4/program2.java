import java.util.*;
class IfDemo{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter the numbr: ");
		int num=sc.nextInt();
		if(num%13==0){
			System.out.println(num+" is in the table of 13");
		}else{
			System.out.println(num+" is not in the table of 13");
		}
	}
}

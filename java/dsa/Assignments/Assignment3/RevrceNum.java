import java.util.*;
class RevrceNum{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter any number: ");
		int num=sc.nextInt();
		int rev=0;
		while(num>0){
			rev=(rev*10)+(num%10);
			num/=10;
		}
	
		System.out.println("Reverce no is: "+rev);
	}
}

import java.util.*;
class DigitCount{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter any number: ");
		int num=sc.nextInt();
		int count=0;
		while(num>0){
			count++;
			num/=10;
		}
		System.out.println("Digit count is: "+count);
	}
}

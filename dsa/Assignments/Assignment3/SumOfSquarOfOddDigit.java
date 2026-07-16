import java.util.*;
class SumOfSquarOfOddDigit{
public static void main(String[] args){
	Scanner sc=new Scanner(System.in);
	System.out.println("Enter any number: ");
	int num=sc.nextInt();
	int sum=0;
	while(num>0){
		int digit=num%10;
		if(digit%2!=0){
			sum=sum+(digit*digit);
		}
		num/=10;
	}
	System.out.println("Sum of odd digit is: "+sum);
}
}

import java.util.*;
class StrongNum{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter any number: ");
		int num=sc.nextInt();
		int temp=num;
		int sum=0;
		while(num>0){
			int digit=num%10;
			int fact=1;
			for(int i=1;i<=digit;i++){
				fact*=i;
			}
			sum+=fact;
			num/=10;
		}
		if(sum==temp)
			System.out.println("Strong number.");
		else
			System.out.println("Not Strong num.");
	}
}

import java.util.*;
class Automorphic{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		int num=sc.nextInt();
		int temp=num;
		int square=num*num;
		int digit=0,var=0,rem=0,rev=0;
		while(num>0){
			digit++;
			num/=10;
		}
		while(digit>0){
			 rem=square%10;
			 var=(var*10)+rem;
			square/=10;
			digit--;
		}
		while(var>0){
			 rem=var%10;
			 rev=(rev*10)+rem;
			var/=10;
		}
		if(rev==temp){
			System.out.println("Automorphic");
		}else{
			System.out.println("Not Automorphic");
		}
	}
}

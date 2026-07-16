import java.util.*;
class Perfectno{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		int num=sc.nextInt();
		int sum=0,x=1;
		while(x<num){
			if(num%x==0){
				sum=sum+x;
			}
			x++;
		}
		if(sum==num){
			System.out.println("Perfect number");
		}else{
			System.out.println("Not Perfect number");
		}
	}
}

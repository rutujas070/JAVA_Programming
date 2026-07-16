import java.util.*;
class Happy{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		int num=sc.nextInt();
		int temp=num;
		boolean isHappyNo=false;
		while(num>9){
			int sum=0;
			while(num>0){
				int rem=num%10;
				int square=rem*rem;
				sum+=square;
				num/=10;
			}
			if(sum==1){
				isHappyNo=true;
				break;
			}else{
				num=sum;
			}
		}
		if(isHappyNo){
			System.out.println("Happy number ");
		}else if(temp==7){
			System.out.println("Happy number");
		}else if(temp==1){
			System.out.println("Happy number");
		}else{
			System.out.println("Not Happy number");
		}
	}
}

import java.util.*;
class IfDemo{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter the selling prise: ");
		int num=sc.nextInt();
		System.out.println("Enter the cost prise:");
		int num1=sc.nextInt();
		int diff=num-num1;
		if(diff>0){
			System.out.println("you have profit of "+diff);
		}else if(diff<0){
			
			System.out.println("loss of "+(-(diff)));
		}else{
			System.out.println("No profit no loss");
		}
	}
}

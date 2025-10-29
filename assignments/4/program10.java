import java.util.*;
class IfDemo{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter the numbr: ");
		int num=sc.nextInt();
		if(num>5){
			System.out.println("Go by bus");
		}else if(num<=5 && num!=0){
			System.out.println("Go by car");
		}else if(num<0){
			System.out.println("Invalid input");
		}else{
			System.out.println("Invalid input");
		}
	}
}

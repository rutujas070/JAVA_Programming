import java.util.*;
class IfDemo{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter the numbr: ");
		float num=sc.nextFloat();
		if(num%6==0){
			System.out.println(num+" is divisible by 6");
		}else{
			System.out.println(num+" is not divisible by 6");
		}
	}
}

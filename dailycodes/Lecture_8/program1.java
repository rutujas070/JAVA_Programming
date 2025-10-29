import java.util.*;
class IODemo{
	public static void main(String[] args){
		System.out.println("Enter int number: ");
		Scanner sc=new Scanner(System.in);
		int num=sc.nextInt();
		System.out.println("Enter int is: "+num);
		System.out.println("Enter float number: ");
		float num1=sc.nextFloat();
		System.out.println("Enter float is: "+num1);
		System.out.println("Enter String number: ");
                String num2=sc.next();
                System.out.println("Enter String is: "+num2);
		System.out.println("Enter Char number: ");
		String num4=sc.next().charAt(0);
                System.out.println("Enter Char is: "+num4);
                System.out.println("Enter boolean number: ");
                boolean num3=sc.nextBoolean();
                System.out.println("Enter boolean is: "+num3);
	}
}

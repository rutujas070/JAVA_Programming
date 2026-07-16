import java.util.*;
class IfDemo{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter the numbr: ");
		int num=sc.nextInt();
		if(num>85){
			System.out.println("First class");
		}else if(num<=85 && num>75){
			System.out.println("Secon class");
		}else if(num<=75 && num>65){
			System.out.println("Third class");
		}else{
			System.out.println("you are falil");
		}

	}
}

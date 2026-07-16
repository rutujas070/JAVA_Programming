import java.util.*;
class IfDemo{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter the numbr: ");
		float num=sc.nextFloat();
		if(num>85.00){
			System.out.println("Medical");
		}else if(num<=85.00 && num>75.00){
			System.out.println("Enginerring");
		}else if(num<=75.00 && num>65.00){
			System.out.println("Pharmasy or batchloars");
		}else{
			System.out.println("you are falil");
		}

	}
}

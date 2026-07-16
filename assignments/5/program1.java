import java.util.*;
class Ques1{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter Any Color: ");
		String color=sc.next();
		switch(color){
			case "Red": 
				System.out.println("Stop");
				break;
			case "Green":
				System.out.println("Go");
				break;
			case "Yellow":
				System.out.println("All can go");
				break;
			default:
				System.out.println("No Such color present in the trafic light");
		}
	}
}

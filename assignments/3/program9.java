import java.util.*;
class IfDemo{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter the two number: ");
		int x=sc.nextInt();
		int y=sc.nextInt();
		if(x>y){
			System.out.println(x+" is greater than "+y);
		}else if(y>x){
			System.out.println(y+" is greater than "+x);
		}else{
			System.out.println("Both input are similar");
		}
	}
}

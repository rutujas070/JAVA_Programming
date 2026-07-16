//Try-Catch finally
import java.util.*;
class Demo{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		int a=sc.nextInt();
		int b=sc.nextInt();
		try{
			System.out.println(a/b);
		}catch(NullPointerException obj){
			System.out.println("Nullpoint Exception");
		}catch(ArithmeticException er){
			System.out.println("Arithamatic Exception");
		}finally{
			System.out.println("In finaly Block");
		}
	}
}

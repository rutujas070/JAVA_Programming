import java.util.*;
class Compositno{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		int num=sc.nextInt();
		int count=0,x=2;
		while(x<num){
			if(num%x==0){
				count++;
			}
			x++;
		}
		if(count>0){
			System.out.println("Composit number");
		}else{
			System.out.println("Not-Composit number");
		}
	}
}



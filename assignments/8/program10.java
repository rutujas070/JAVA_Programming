import java.util.*;
class Ques10{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		int row=sc.nextInt();
		for(int i=1;i<=row;i++){
			int n=i%3;
			for(int j=1;j<=row;j++){
				if(n==0){
					System.out.print("@"+" ");
				}else if(n==1){
					System.out.print("#"+" ");
				}else{
					System.out.print("$"+" ");
				}
			}
			System.out.println();
		}
	}
}

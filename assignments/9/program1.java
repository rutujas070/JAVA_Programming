import java.util.*;
class Ques1{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		int row=sc.nextInt();
		char ch=(char)(64+row);
		for(int i=1;i<=row;i++){
			for(int j=1;j<=row;j++){
				System.out.print(ch+"\t");
			}
			System.out.println();
			ch--;
		}
	}
}
			

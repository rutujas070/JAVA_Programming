import java.util.*;
class Ques12{
        public static void main(String[] args){
                Scanner sc=new Scanner(System.in);
                System.out.println("Enter the row number: ");
                int row=sc.nextInt();
                for(int i=1;i<=row;i++){
			int n=row;
                        for(int j=1;j<=i;j++){
                                System.out.print(n+"\t");
				n--;
                        }
                        System.out.println();
                }
        }
}

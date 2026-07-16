import java.util.*;
class Ques2{
        public static void main(String[] args){
                Scanner sc=new Scanner(System.in);
                System.out.println("Enter the row number: ");
           	int n=1;
	   	int row=sc.nextInt();
                for(int i=1;i<=row;i++){
                        for(int j=1;j<=i;j++){
                                System.out.print(n+"\t");
				n++;
                        }
                        System.out.println();
                }
        }
}

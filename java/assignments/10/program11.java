import java.util.*;
class Ques11{
        public static void main(String[] args){
                Scanner sc=new Scanner(System.in);
                System.out.println("Enter the row number: ");
                int row=sc.nextInt();
		int n=row;
                for(int i=1;i<=row;i++){
                        for(int j=1;j<=(row-i)+1;j++){
                                System.out.print((n*j)+"\t");
                        }
			n--;
                        System.out.println();
                }
        }
} 

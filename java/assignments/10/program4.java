import java.util.*;
class Ques4{
        public static void main(String[] args){
                Scanner sc=new Scanner(System.in);
                System.out.println("Enter the row number: ");
           	char ch=65;
	   	int row=sc.nextInt();
                for(int i=1;i<=row;i++){
                        for(int j=1;j<=i;j++){
                                System.out.print(ch+"\t");
				ch++;
                        }
                        System.out.println();
                }
        }
}

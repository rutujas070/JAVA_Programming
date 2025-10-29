import java.util.*;
class Ques10{
        public static void main(String[] args){
                Scanner sc=new Scanner(System.in);
                System.out.println("Enter the row number: ");
                int row=sc.nextInt();
                for(int i=1;i<=row;i++){
             		char ch=(char)(64+row);
                        for(int sp=1;sp<i;sp++){
                                System.out.print("\t");
                        }
                        for(int j=1;j<=(row-i)+1;j++){
                              	System.out.print(ch+"\t");
				ch--;
                        }

                        System.out.println();
		}
	}
}
    

import java.util.*;
class Ques3{
        public static void main(String[] args){
                Scanner sc=new Scanner(System.in);
                System.out.println("Enter the row number: ");
	   	int row=sc.nextInt();
		char ch=(char)(64+row);
		char ch2=ch;
                for(int i=1;i<=row;i++){
                        for(int sp=1;sp<=(row-i);sp++){
                                System.out.print("\t");
                        }
                        for(int j=1;j<=i;j++){
                                System.out.print(ch+"\t");
				ch++;
                        }
			ch=--ch2;
                        System.out.println();
                }
        }
} 

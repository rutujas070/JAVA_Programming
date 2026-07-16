import java.util.*;
class Ques8{
        public static void main(String[] args){
                Scanner sc=new Scanner(System.in);
                System.out.println("Enter the row number: ");
                int row=sc.nextInt();
                for(int i=1;i<=row;i++){
			int n=i;
                        for(int sp=1;sp<i;sp++){
                                System.out.print("\t");
                        }
                        for(int j=1;j<=(row-i)+1;j++){
                                System.out.print(n+"\t");
				n++;
                        }
                        System.out.println();
                }
        }
}


import java.util.*;
class Ques4{
        public static void main(String[] args){
                Scanner in=new Scanner(System.in);
                int row=in.nextInt();
                for(int i=1;i<=row;i++){
			int n=1;
                        for(int sp=1;sp<=(row-i);sp++){
                                System.out.print("\t");
                        }
                        for(int j=1;j<=(i*2)-1;j++){
                                System.out.print(n+"\t");
				n++;
                        }
                        System.out.println();
                }
        }
}  

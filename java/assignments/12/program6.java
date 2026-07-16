import java.util.*;
class Ques6{
        public static void main(String[] args){
                Scanner in=new Scanner(System.in);
                int row=in.nextInt();
                for(int i=1;i<=row;i++){
                        for(int sp=1;sp<i;sp++){
                                System.out.print("\t");
                        }
                        for(int j=1;j<=(row-i)*2+1;j++){
                                System.out.print(i+"\t");
                        }
                        System.out.println();
                }
        }
}

import java.util.*;
class Ques2{
        public static void main(String[] arg){
                Scanner sc=new Scanner(System.in);
                int row=sc.nextInt();
                int n=1;
                for(int i=1;i<=row;i++){
                        for(int j=1;j<=row;j++){
                                System.out.print((n*n)+" ");
                                n++;
                        }
                        System.out.println();
                }
        }
}

import java.util.*;
class Ques8{
        public static void main(String[] arg){
                Scanner sc=new Scanner(System.in);
                int row=sc.nextInt();
                char ch=65;
                for(int i=1;i<=row;i++){
                        for(int j=1;j<=row;j++){
                                System.out.print(ch+" ");
                                ch++;
                        }
                        System.out.println();
                }
        }
}

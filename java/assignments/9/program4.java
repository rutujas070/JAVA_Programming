import java.util.*;
class Ques4{
        public static void main(String[] args){
                Scanner sc=new Scanner(System.in);
                int row=sc.nextInt();
                for(int i=1;i<=row;i++){
                        int n=i;
                        for(int j=1;j<=row;j++){
                                System.out.print(n+"\t");
                                n+=i;
                        }
                        System.out.println();
                }
        }
}

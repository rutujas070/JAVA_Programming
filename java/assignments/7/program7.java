import java.util.*;
class Ques7{
        public static void main(String[] arg){
                Scanner sc=new Scanner(System.in);
                int row=sc.nextInt();
                for(int i=1;i<=row;i++){
			int n=row;
                        for(int j=1;j<=row;j++){
                                System.out.print(n+" ");
                                n--;
                        }
                        System.out.println();
                }
        }
}

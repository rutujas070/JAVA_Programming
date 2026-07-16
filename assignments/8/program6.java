import java.util.*;
class Ques6{
        public static void main(String[] args){
                Scanner sc=new Scanner(System.in);
                int row=sc.nextInt();
		int n=row;
		int m=row;
                for(int i=1;i<=row;i++){
                        for(int j=1;j<=row;j++){
                                System.out.print(n+" ");
                                n+=row;
                        }
                        System.out.println();
			m=m-1;
			n=m;

                }
        }
}

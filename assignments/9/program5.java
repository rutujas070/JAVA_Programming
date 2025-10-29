import java.util.*;
class Ques5{
        public static void main(String[] args){
                Scanner sc=new Scanner(System.in);
                int row=sc.nextInt();
		int n=1;
                for(int i=1;i<=row;i++){
                        for(int j=1;j<=row;j++){
                                if(n%2==0){
					System.out.print((n*n)+"\t");
				}else{
					System.out.print((n*n*n)+"\t");
				}
				n++;
                        }
                        System.out.println();
                }
        }
}

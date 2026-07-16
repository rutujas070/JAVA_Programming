import java.util.*;
class Ques2{
        public static void main(String[] args){
                Scanner sc=new Scanner(System.in);
		String str=sc.next();
                int row=sc.nextInt();
                for(int i=0;i<row;i++){
                        for(int j=0;j<row;j++){
                                System.out.print(str+" ");
                        }
                System.out.println();
                }
        }
}

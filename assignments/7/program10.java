import java.util.*;
class Ques10{
        public static void main(String[] arg){
                Scanner sc=new Scanner(System.in);
                int row=sc.nextInt();
                for(int i=1;i<=row;i++){
			char ch=65;
                        for(int j=1;j<=row;j++){
                                System.out.print(j+""+ch+" ");
                                ch++;
                        }
                        System.out.println();
                }
        }
}

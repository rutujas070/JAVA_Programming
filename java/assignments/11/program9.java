import java.util.*;
class Ques9{
        public static void main(String[] args){
                Scanner sc=new Scanner(System.in);
                System.out.println("Enter the row number: ");
                int row=sc.nextInt();
                char ch2=65;
                char ch3=65;
                for(int i=1;i<=row;i++){
                        int m=1;
                        for(int sp=1;sp<i;sp++){
                                System.out.print("\t");
                                m++;
                        }

                        for(int j=1;j<=(row-i)+1;j++){
                                if(row%2!=0){
                                if(m%2==0){
                                        int n=ch3;
                                        System.out.print(n+"\t");
                                }else{
                                        System.out.print(ch3+"\t");
                                }
                                m++;
                                ch3++;
                                }
                                else{
                                        if(m%2!=0){
                                        int n=ch3;
                                        System.out.print(n+"\t");
                                }else{
                                        System.out.print(ch3+"\t");
                                }
                                m++;
                                ch3++;
                                }
                        }

                        System.out.println();
			ch3=++ch2;
                }
        }
}


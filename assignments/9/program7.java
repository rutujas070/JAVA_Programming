import java.util.*;
class Ques7{
        public static void main(String[] args){
                Scanner sc=new Scanner(System.in);
                int row=sc.nextInt();
		int n=row;
		char ch=(char)(64+row);
                for(int i=1;i<=row;i++){
                        for(int j=1;j<=row;j++){
                                if(i%2==0){
					System.out.print(n+"\t");
				}else{
					System.out.print(ch+"\t");
				}

                        }
                        System.out.println();
			ch--;
			n--;
                }
        }
}

import java.util.*;
class Ques9{
        public static void main(String[] args){
                Scanner sc=new Scanner(System.in);
                int row=sc.nextInt();
                for(int i=1;i<=row;i++){
                    	int n=row;                                                                                                                           char aCh=65;                                                                                                                         char ch=(char)(64+row);       
			for(int j=1;j<=row;j++){
                                if(i%2!=0){
					System.out.print(j+""+aCh+" ");
					aCh++;
				}else{
					System.out.print(n+""+ch+" ");
					n--;
					ch--;
				}
                        }
                        System.out.println();
                }
        }
}

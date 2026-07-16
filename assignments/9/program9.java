import java.util.*;
class Ques9{
        public static void main(String[] args){
                Scanner sc=new Scanner(System.in);
                int row=sc.nextInt();
                for(int i=1;i<=row;i++){
			char ach=65;
			int n=row;
                        char ch=(char)(64+row);
                        for(int j=1;j<=row;j++){

                                if(j%2==0){
                                        if(i%2==0){
					System.out.print(j+"\t");
                       
			       		}else{
						System.out.print(n+"\t");
					}
                              }else{
                                        if(i%2==0){
                                        System.out.print(ach+"\t");
					}else{  
						System.out.print(ch+"\t");                                                                                                    } 
                                
			      }
			      n--;
			      ch--;
			      ach++;

                        }
                        System.out.println();
                }
        }
}

import java.util.*;
class Ques5{
        public static void main(String[] args){
                Scanner in=new Scanner(System.in);
                int row=in.nextInt();
	   	for(int i=1;i<=row;i++){
			char Ach=65;
                	char ach=97;
                        for(int sp=1;sp<=(row-i);sp++){
                                System.out.print("\t");
                        }
                        for(int j=1;j<=(i*2)-1;j++){
                               if(i%2==0){
				       System.out.print(ach+"\t");
				       ach++;
				}else{
					System.out.print(Ach+"\t");
					Ach++;
				}
                        }
                        System.out.println();
                }
        }
} 

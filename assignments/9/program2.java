import java.util.*;
class Ques2{
        public static void main(String[] args){
                Scanner sc=new Scanner(System.in);
                int row=sc.nextInt();
                for(int i=1;i<=row;i++){
			char ch=(char)(64+row);
			char aCh=65;
                        for(int j=1;j<=row;j++){
                                if(i%2==0){
					System.out.print(aCh+"\t");
					aCh++;
				}else{
					System.out.print(ch+"\t");
					ch--;
				}

			}  
			System.out.println();			                                                                                                    
		}                                                                                                                            }                                                                                                                            }  

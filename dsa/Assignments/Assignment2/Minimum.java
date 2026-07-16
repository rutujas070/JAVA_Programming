import java.util.Scanner;
class Minimum{
        public static void main(String[] args){
                Scanner sc=new Scanner(System.in);
                System.out.println("Enter size of arry: ");
                int n=sc.nextInt();
                int arr[]=new int[n];
                for(int i=0;i<n;i++){

                        arr[i]=sc.nextInt();
                }
		int min=arr[0];
                for(int i=0;i<n;i++){
                        if(min>arr[i]){ 
				min=arr[i];
			}
		}
		System.out.println("Minimum element of arry is: "+min);                                                                          }                                                                                                                            }  

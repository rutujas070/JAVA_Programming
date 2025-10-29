import java.util.Scanner;
class PosiNigaElement{
        public static void main(String[] args){
                Scanner sc=new Scanner(System.in);
                int size=sc.nextInt();
                int positCount=0,nigaCount=0,zeroCount=0;
                int arr[]=new int[size];
                for(int i=0;i<size;i++){
                        arr[i]=sc.nextInt();
                }
                for(int i=0;i<size;i++){
                        if(arr[i]>0){
                                positCount++;
                        }else if(arr[i]==0){
                                zeroCount++;
                        }else{
				nigaCount++;
			}
                }
                System.out.println("Positve no. count: "+positCount);
                System.out.println("Zero no. count: "+zeroCount);
		System.out.println("Nigative no. count: "+nigaCount);
        }
}

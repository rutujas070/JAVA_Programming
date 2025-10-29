import java.util.Scanner;
class SecondLargElement{
        public static void main(String[] args){
                Scanner sc=new Scanner(System.in);
                System.out.println("Enter size of arry: ");
                int n=sc.nextInt();
		int max=0;
                int secmax=0;                                                                                                                           int arr[]=new int[n];
                for(int i=0;i<n;i++){
                                                                                                                                                             arr[i]=sc.nextInt();                                                                                                         }
                for(int i=0;i<n;i++){
			if(max<arr[i]){
				secmax=max;
				max=arr[i];
			}else if(secmax<arr[i] && arr[i]!=max){
				secmax=arr[i];
			}
		}
		System.out.println("Second Max is: "+secmax);
	}
}

				 

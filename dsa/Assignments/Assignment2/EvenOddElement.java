import java.util.Scanner;
class EvenOddNum{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter the size of Arry: ");
		int size=sc.nextInt();
		int evenCount=0,oddCount=0;
		int arr[]=new int[size];
		for(int i=0;i<size;i++){
			arr[i]=sc.nextInt();
		}
		for(int i=0;i<size;i++){
			if(arr[i]%2==0){
				evenCount++;
			}else{
				oddCount++;
			}
		}
		System.out.println("Even no count: "+evenCount);
		System.out.println("Odd no count: "+oddCount);
	}
}

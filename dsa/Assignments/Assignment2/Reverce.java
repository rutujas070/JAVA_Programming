import java.util.Scanner;
class Reverce{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter the size of arry: ");
		int n=sc.nextInt();
		int m=n;
		int x=--m;
		int arr[]=new int[n];
		for(int i=0;i<n;i++){
			arr[i]=sc.nextInt();
		}
		int arr1[]=new int[n];
		for(int i=0;i<n;i++){
			arr1[i]=arr[x];
			x--;
		}
		for(int i=0;i<n;i++){
			System.out.print(arr1[i]+"\t");
		}
		System.out.println();
	}
}

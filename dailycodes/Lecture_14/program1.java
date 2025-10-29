import java.util.*;
class Ques1{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		int arrSize=sc.nextInt();
		int arr[]=new int[5];
		System.out.println("Enter Array Element: ");
		for(int i=0;i<arrSize;i++){
			arr[i]=sc.nextInt();
		}
		System.out.println("Array Element are: ");
		for(int i=0;i<arrSize;i++){
			System.out.println(arr[i]);
		}
	}
}


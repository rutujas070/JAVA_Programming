import java.util.*;
class SortElementBy012{
	static void SortElement(int array[]){
		for(int i=0;i<(array.length-1);i++){
			for(int j=i;j<array.length;j++){
				if(array[i]>array[j]){
					int temp=array[i];
					array[i]=array[j];
					array[j]=temp;
				}
			}
		}
		for(int i=0;i<array.length;i++){
			System.out.print(array[i]+"\t");
		}
	}
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter a size of array: ");
		int n=sc.nextInt();
		int array[]=new int[n];
		for(int i=0;i<n;i++){
			array[i]=sc.nextInt();
		}
		SortElement(array);
	}
}

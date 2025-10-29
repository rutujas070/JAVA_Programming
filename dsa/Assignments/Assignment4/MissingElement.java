import java.util.*;
class MissingElement{
	static int MissingValue(int array[],int count){
		for(int i=0;i<(array.length-1);i++){
			if(array[i]!=count){
				System.out.println("Missing Element is: "+count);
				return count;
				
			}else{
				count++;
			}

		}
		return -1;
	}
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter size of array: ");
		int n=sc.nextInt();
		int count=1;
		int array[]=new int[n];
		for(int i=0;i<(n-1);i++){
			array[i]=sc.nextInt();
		}
		MissingValue(array,count);
		
	}
}


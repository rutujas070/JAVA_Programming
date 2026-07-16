import java.util.*;
class SumOfEachRowIn2D{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter the row and column no: ");
		int row=sc.nextInt();
		int col=sc.nextInt();
		int [][] array=new int[row][col];
		for(int i=0;i<array.length;i++){
			for(int j=0;j<array.length;j++){
				array[i][j]=sc.nextInt();
			}
		}

		for(int i=0;i<array.length;i++){
			int sum=0;
			for(int j=0;j<array.length;j++){
				sum=sum+array[i][j];
			}
			System.out.println("Sum of "+i+"row is: "+sum);
			System.out.println();
		}
	}
}

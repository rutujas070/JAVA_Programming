import java.util.*;
class SmallElementin2D{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter the row and col no: ");
		int row=sc.nextInt();
		int col=sc.nextInt();

		int array[][]=new int[row][col];

		for(int i=0;i<array.length;i++){
			for(int j=0;j<array.length;j++){
				array[i][j]=sc.nextInt();
			}
		}

		int small=array[0][0];
		for(int i=0;i<array.length;i++){
			for(int j=0;j<array.length;j++){
				if(array[i][j]<=small){
					small=array[i][j];
				}
			}
		}
		System.out.println("Small element in array is: "+small);
	}
}

							

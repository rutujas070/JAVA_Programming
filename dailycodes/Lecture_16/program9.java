import java.util.*;
class Ques9{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		int row=sc.nextInt();
		int col=sc.nextInt();
		int leftDigonalSum=0;
		int rightDigonalSum=0;
		int m=col-1;
		int arr[][]=new int[row][col];
		System.out.println("Enter Array Element: ");
		for(int i=0;i<row;i++){
			for(int j=0;j<col;j++){
				arr[i][j]=sc.nextInt();
			}
		}
		System.out.println("Array: ");
		for(int i=0;i<row;i++){
                        for(int j=0;j<col;j++){
                                System.out.print(arr[i][j]+" ");
                        }
			System.out.println();
                }
		for(int i=0;i<row;i++){
			int n=i;
			for(int j=0;j<col;j++){
				if(i==j){
					leftDigonalSum+=arr[i][j];
				}
				else if(i==n && j==m){
					if(i==j)
						continue;

					rightDigonalSum+=arr[i][j];
				}
		       }
		       m--;
		       n--;
  		}
	      System.out.println("Sum of Left Digonal Element: "+leftDigonalSum);
	      System.out.println("Sum of Right Digonal Element: "+rightDigonalSum);
     }
}

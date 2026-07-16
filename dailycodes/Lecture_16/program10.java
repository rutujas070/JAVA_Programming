import java.util.*;
class Ques10{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		int row=sc.nextInt();
		int col=sc.nextInt();
		int sum=0;
		int arr[][]=new int[row][col];
		System.out.println("Enter Arrary Elements: ");
		for(int i=0;i<row;i++){
			for(int j=0;j<col;j++){
				arr[i][j]=sc.nextInt();
			}
		}
		for(int i=0;i<row;i++){
                        for(int j=0;j<col;j++){
                                sum+=arr[i][j];
                        }
                }
		System.out.println("Sum of all array elements is: "+sum);
	}
}


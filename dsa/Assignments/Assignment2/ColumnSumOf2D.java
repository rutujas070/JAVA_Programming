import java.util.*;
class ColumSumOf2D{
        public static void main(String[] args){
                Scanner sc=new Scanner(System.in);
                System.out.println("Enter rwo and column no: ");
                int row=sc.nextInt();
                int col=sc.nextInt();
                int[][] array=new int[row][col];
                for(int i=0;i<row;i++){
                        for(int j=0;j<col;j++){
                                array[i][j]=sc.nextInt();
                        }
                }
                int sum=0;
                for(int j=0;j<col;j++){
			sum=0;
                        for(int i=0;i<row;i++){
                                sum+=array[i][j];
                        }
                        System.out.println("Sum of "+(j+1)+" column is: "+sum);
                       
                }
        }
}

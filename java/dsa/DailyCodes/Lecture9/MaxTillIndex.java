/*Find the maximum element upto given index i*/ 

package DailyCodes.Lecture9;
import java.util.Scanner;
public class MaxTillIndex {
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        System.out.println("Enter End Index: ");
        int end=sc.nextInt();
        System.out.println("Endter Length of arrya: ");
        int n=sc.nextInt();
        int[] leftMax=new int[end+1];
        int[] array=new int[n];
        for(int i=0;i<=array.length-1;i++){
            array[i]=sc.nextInt();
        }
        leftMax[0]=array[0];
        for(int i=1;i<=end;i++){
            if(array[i]>leftMax[i-1]){
                leftMax[i]=array[i];
            }else{
                leftMax[i]=leftMax[i-1];
            }
        }

        for(int i=0;i<leftMax.length;i++){
            System.out.print(leftMax[i]+" ");
        }
        System.out.println();

        System.out.print("The Maximum element till "+end+"is :"+leftMax[end]+" ");

    }
}

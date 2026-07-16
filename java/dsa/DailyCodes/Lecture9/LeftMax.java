/*Given an interger arry of a size n Build a array of a left of a i contains the maximum for the index o to the index i*/ 
package DailyCodes.Lecture9;
import java.util.Scanner;
public class LeftMax {
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        int n=sc.nextInt();
        int[] leftMax=new int[n];
        int[] array=new int[n];
        for(int i=0;i<=array.length-1;i++){
            array[i]=sc.nextInt();
        }
        leftMax[0]=array[0];
        for(int i=1;i<array.length;i++){
            if(array[i]>leftMax[i-1]){
                leftMax[i]=array[i];
            }else{
                leftMax[i]=leftMax[i-1];
            }
        }

        for(int i=0;i<leftMax.length-1;i++){
        System.out.print(leftMax[i]+" ");
        }

    }
}

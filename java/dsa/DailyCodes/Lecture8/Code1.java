//Develping a new arrya from a given array **Using Prifixsum**

package DailyCodes.Lecture8;
import java.util.Scanner;
public class Code1 {
    static void printSum(int array[],int q){
        int c=0;
        Scanner sc=new Scanner(System.in);
        for(int i=0;i<q;i++){
            int sIndex=sc.nextInt();
            int eIndex=sc.nextInt();
            int sum=0;
            for(int j=sIndex;j<=eIndex;j++){
                 sum+=array[j];
            }
            System.out.println("Query"+i+"Start "+sIndex+"End "+eIndex+" sum is "+sum);
        }
        System.out.println(c);
    }
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        int Q=sc.nextInt();
        int array[]=new int[]{-3,6,2,4,5,2,8,-9,3,1};
        printSum(array,Q);
    }
}

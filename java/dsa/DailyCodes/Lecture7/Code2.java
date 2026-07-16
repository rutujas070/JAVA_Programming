package DailyCodes.Lecture7;

import java.util.Scanner;

public class Code2 {
    public static void main(String[] args) {
        int array[]=new int[]{3,5,2,1,-3,7,8,15,6,13};
        int count=0;
        Scanner sc=new Scanner(System.in);
        int k=sc.nextInt();
        for(int i=0;i<array.length-1;i++){
            for(int j=i+1;j<array.length;j++){
                if(array[i]+array[j]==k){
                    count++;
                }
            }
        }
        System.out.println("Count: "+count*2);
    }
}

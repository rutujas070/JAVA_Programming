

//******* Print String Character by Character */

package String_1;

import java.util.Scanner;

public class demo1 {
    void printString(String str){
        for(int i=0;i<=str.length()-1;i++){
            System.out.println(str.charAt(i));
        }
    }
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        String str=sc.next();
        demo1 de1=new demo1();
        de1.printString(str);
    }
}

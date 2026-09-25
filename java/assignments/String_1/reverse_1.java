package String_1;

import java.util.Scanner;

public class reverse_1 {
     static String reverseString(String str){
        String rev="";
        for(int i=str.length()-1;i>=0;i--){
            rev +=str.charAt(i);
        }
        return rev;
    }
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
       System.out.println(reverse_1.reverseString(sc.next()));
    }
}

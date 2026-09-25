package String_1;

import java.util.Scanner;

public class reverse_2 {
    static String findReverse(String str){
        StringBuffer str1=new StringBuffer(str);
        return str1.reverse().toString();
    }

    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        System.out.println(reverse_2.findReverse(sc.next()));
    }
}

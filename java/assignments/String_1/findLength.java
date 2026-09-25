package String_1;

import java.util.Scanner;

public class findLength {
     static int countLength(String str){
        int count=0;
        for(int i=0;i<=str.length()-1;i++){
            count++;
        }
        return count;
    }
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        String str=sc.next();
        System.out.println(findLength.countLength(str));
    }
}

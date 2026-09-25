package String_1;

import java.util.Scanner;

public class wordCount {
   static int countWords(String str){
        int count=0;
        for(int i=0;i<=str.length()-1;i++){
            char ch=str.charAt(i);
            if((ch>='A' && ch<='Z') || (ch>='a' && ch<='z')){
                count ++;
            }
        }
        return count;
    }
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        System.out.println(wordCount.countWords(sc.next()));
    }
}

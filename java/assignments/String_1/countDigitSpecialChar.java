package String_1;

import java.util.Scanner;

public class countDigitSpecialChar {
    void count(String str){
        char ch;
        int digit_count=0;
        int spetial_count=0;
        int char_count=0;
        for(int i=0;i<=str.length()-1;i++){
            ch=str.charAt(i);
            if(ch>='0' && ch<='9'){
                digit_count ++;
            }
            else if(!((ch>='A' && ch<='Z' )||(ch>='a' && ch<='z'))){
                spetial_count ++;
            }else{
                char_count++;
            }
        }
        System.out.println("Digi Count: "+digit_count);
        System.out.println("Spetial Character Count: "+spetial_count);
        System.out.println("Char Count: "+char_count);
    }
    public static void main(String[] args) {
        countDigitSpecialChar obj=new countDigitSpecialChar();
        Scanner sc=new Scanner(System.in);
        obj.count(sc.next());
    }
}

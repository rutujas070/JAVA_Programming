package String_1;

import java.util.Scanner;

public class RemoveSpace {
    static void removeString(String str){
        System.out.println(str.replace(" ", ""));          // remove space
        System.out.println(str.replaceAll("\\s", ""));      // remove \n \t \r
        System.out.println(str.trim());                     // remove left write space
        System.out.println(str.replaceAll("\\s+", " "));    // remove extra space with one space
    }
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        RemoveSpace.removeString(sc.nextLine());
    }
}

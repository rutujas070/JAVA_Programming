/*
Given an Character array (Lower Letter) Return the count of pair (i,j) such that
a) i<j
b) arr[i]='a' arr[j]='g'
*/ 

// package DailyCodes.Lecture10;

import java.util.Scanner;

public class CountPair {
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        int n=sc.nextInt();
        char[] array=new char[n];
        for(int i=0;i<array.length;i++){
            array[i]=sc.next().charAt(0);
        }
        int count=0;
        for(int i=0;i<array.length-1;i++){
            if(array[i]=='a'){
                for(int j=i+1;j<array.length;j++){
                    if(array[j]=='g'){
                        count++;
                    }
                }
            }
        }
        System.out.println("Count of pair (a,g) is: "+count);
    }
}

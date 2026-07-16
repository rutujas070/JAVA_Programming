import java.util.*;
class SquareOfOddDigit{
        public static void main(String[] args){
                Scanner sc=new Scanner(System.in);
                int num=sc.nextInt();
                while(num>0){
                        int digit=num%10;
                        if(digit%2==0){
                                System.out.println("Even Digit: "+digit);
                        }else{
				System.out.println("Square of Odd Digit: "+(digit*digit));
			}
                        num=num/10;
                }
                
        }
} 

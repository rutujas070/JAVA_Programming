import java.util.*;
class Ques4{
        public static void main(String[] args){
                Scanner sc=new Scanner(System.in);
                System.out.println("Enter First Number: ");
        	int num1=sc.nextInt();
		System.out.println("Enter Second Number: ");
		 int num2=sc.nextInt();
		System.out.println("Enter Operator:");
		char operator=sc.next().charAt(0);
                switch(operator){
                        case '+':
                                System.out.println("Addition is: "+(num1+num2));
                                break;
                        case '-':
                                System.out.println("Substration is: "+(num1-num2));
                                break;
                        case '*':
                                System.out.println("Multiplication is: "+(num1*num2));
                                break;
                        case '%':
                                System.out.println("Reminder is: "+(num1%num2));
                                break;
                        case '/':
                                System.out.println("Division is: "+(num1/num2));
                                break;
                        default:
                                System.out.println("Enter valid Operator");
                }
        }
}

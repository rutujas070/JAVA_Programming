import java.util.*;
class Ques2{
        public static void main(String[] args){
                Scanner sc=new Scanner(System.in);
                System.out.println("Enter Your Grad: ");
                char grad=sc.next().charAt(0);
                switch(grad){
                        case 'A':
                                System.out.println("Excellent");
                                break;
                        case 'B':
                                System.out.println("Very Good");
                                break;
                        case 'C':
                                System.out.println("Good");
                                break;
			case 'O':
                                System.out.println("Outstanding");                                     
				break;
			case 'F':
                                System.out.println("Fail");
                                break;
			case 'P':
                                System.out.println("Pass");
                                break;
                        default:
                                System.out.println("Enter valid Grad");
                }
        }
}

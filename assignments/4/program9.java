import java.util.*;
class IfDemo{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter three numbr: ");
		int num=sc.nextInt();
		int num1=sc.nextInt();
		int num2=sc.nextInt();
		 if(num2*num2+num1*num1==num*num){
                        System.out.println("num: "+num+" num1: "+num1+" num2:"+num2+" is pythogorus triplet ");
                }else if(num*num+num1*num1==num2*num2){
                        System.out.println("num: "+num+" num1: "+num1+" num2:"+num2+" is pythogorus triplet ");
		}else if(num2*num2+num*num==num1*num1){ 
			System.out.println("num: "+num+" num1: "+num1+" num2:"+num2+" is pythogorus triplet ");
		}else{
			System.out.println("This is not pythogorus triplet");
		}
	}
}

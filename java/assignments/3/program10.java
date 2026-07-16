import java.util.*;
class IfDemo{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter Number: ");
		int num=sc.nextInt();
		if(num==1){
			System.out.println("Jan");
		}else if(num==2){
			System.out.println("Feb");
		}else if(num==3){
                        System.out.println("March");
                }else if(num==4){
                        System.out.println("April");
                }else if(num==5){
                        System.out.println("May");
                }else if(num==6){
                        System.out.println("Jun");
               }else if(num==7){
                        System.out.println("July");
                }else if(num==8){
                        System.out.println("Aug");
                }else if(num==9){
                        System.out.println("Septmber");
                }else if(num==10){
                        System.out.println("Octo");
                }else if(num==11){
                        System.out.println("November");
                }else if(num==12){
                        System.out.println("December");
                }
		else{
                        System.out.println("Invalid input");
                }
	}
}


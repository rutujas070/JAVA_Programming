import java.util.*;
class Ques9{
	public static void main(String[] args){
		Scanner sc=new Scanner(System.in);
		System.out.println("Enter the Five Subject marks: ");
		int sub1=sc.nextInt();
		int sub2=sc.nextInt();
		int sub3=sc.nextInt();
		int sub4=sc.nextInt();
		int sub5=sc.nextInt();
		if(sub1>=35&&sub2>=35&&sub3>=35&&sub4>=35&&sub5>=35){
			int marks=sub1+sub2+sub3+sub4+sub5;
			float avg=marks/5;
			char grad;
			if(avg>=80){
				grad='A';
			}else if(avg<80 && avg>=70){
				grad='B';
			}else if(avg<70 && avg>=60){
				grad='C';
			}else{
				grad='p';
			}
			switch(grad){
				case 'A':
					System.out.println("You Got Distinction");
					break;
				case 'B':
					System.out.println("You Got First Class");
					break;
				case 'C':
					System.out.println("You Got Second Class");
					break;
				case 'P':
					System.out.println("You Got Third Class");
					break;
				default:
					System.out.println("You are just pass");

			}
		}else{
			System.out.println("You are faill");
		}
	}
}

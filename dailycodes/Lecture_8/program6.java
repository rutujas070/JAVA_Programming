import java.util.*;
class CompInfo{
        public static void main(String[] args){
                Scanner sc=new Scanner(System.in);
                System.out.println("Enter  Company Name: ");
                String compName=sc.next();
                System.out.println("Enter  Company Location: ");
                String compLocation=sc.next();
                System.out.println("Enter Employee count: ");
                int empCount =sc.nextInt();
                System.out.println("Enter Employee Salary: ");
                float empSalary=sc.nextFloat();
                System.out.println();
                System.out.println("Company Name: "+compName);
                System.out.println("Company Location: "+compLocation);
                System.out.println("Employee count: "+empCount);
                System.out.println("Employee Salary: "+empSalary);
        }
}     

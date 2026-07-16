class Demo2{
        static int empId;
        static String empName;

        static void empInfo(){
                System.out.println(empId);              //0
                System.out.println(empName);            //null
        }
}

class Demo3{
        public static void main(String[] args){
                //Demo1 obj=new Demo1();
                //obj.empInfo();

		//for avoiding obje we have to maek all static because from static we can call to static only

		Demo2.empInfo();
        }
}

	//So, conclusion is: instance variable and static (global) has default value 0 and null

class Demo1{
        int empId=10;
        String empName="Ram";

        void empInfo(){
                System.out.println(empId);              //10
                System.out.println(empName);            //Ram
        }
}

class Demo2{
        public static void main(String[] args){
                Demo1 obj=new Demo1();
                obj.empInfo();
        }
}

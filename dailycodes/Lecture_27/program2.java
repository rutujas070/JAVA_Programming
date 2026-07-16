class Demo2{
         int y=20;

        static{
                System.out.println("In Static Block1");
        }
        static void fun(){
                System.out.println("In Static method");
        }
        {
                System.out.println("In Non Static Block1");
        }
        void run(){
                System.out.println("In Non Static method");
        }
        Demo2(){
                System.out.println("In Demo1 constructor");
        }
        public static void main(String[] args){
                System.out.println("In Main");
		Demo2 obj=new Demo2();
        }
        {
                System.out.println("In Non Static Block2");
        }
        static{
                System.out.println("In Static Block2");
        }
}

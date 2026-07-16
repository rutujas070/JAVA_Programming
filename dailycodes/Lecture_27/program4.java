class Demo4{
         int y=20;
        static int x=10;
        static{
                System.out.println("Static variable x: "+x);
                System.out.println("In Static Block1");
        }
        static void fun(){
                System.out.println("In Static method");
        }
        {
                System.out.println("Instance variable y: "+y);
                System.out.println("In Non Static Block1");
        }
        void run(){
                System.out.println("In Non Static method");
        }
        Demo4(){
                System.out.println("In Demo1 constructor");
        }
        public static void main(String[] args){
                System.out.println("In Main");
                Demo4 obj=new Demo4();
		obj.run();
		fun();
        }
        {
                System.out.println("In Non Static Block2");
        }
        static{
                System.out.println("In Static Block2");
        }
}

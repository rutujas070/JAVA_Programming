interface Demo1{
        static void fun(){
                System.out.println("In Common fun");
        }
        void run();
}
class DemoChild1 implements Demo1{
        public void run(){
                System.out.println("In-Child1");
        }
}
class DemoChild2 implements Demo1{
        public void run(){
                System.out.println("In-Child2");
        }
}
class Client{
        static public void main(String[] args){
                Demo1 obj=new DemoChild1();
                Demo1 obj1=new DemoChild2();

                obj.fun(); 	//Error
                obj.run();

                obj1.fun();	//Error
                obj1.run();

		DemoChild1.fun();	//Error aahe karan static method child made yet nahi
        }
} 

		//Error /interface chi Static method child class made yet nahi

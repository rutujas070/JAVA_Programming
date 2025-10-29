interface Demo1{
        default void fun(){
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
class DemoChild3 implements Demo1{
	public void fun(){
		System.out.println("Common default can be change");
	}
	public void run(){
		System.out.println("In-Child3");
	}
}
class Client{
        static public void main(String[] args){
                Demo1 obj=new DemoChild1();
                Demo1 obj1=new DemoChild2();
		Demo1 obj2=new DemoChild3();

                obj.fun();
                obj.run();

                obj1.fun();
                obj1.run();

		obj2.fun();
		obj2.run();
        }
}   

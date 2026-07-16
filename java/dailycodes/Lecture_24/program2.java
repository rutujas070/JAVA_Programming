class pro2{
        int x=10;
        static int y=20;

        void fun(){
		System.out.println("In non static");
                System.out.println("non static x: "+x);
		System.out.println("static Y: "+y);    //non static madun static access hote
		System.out.println("Static End");
        }
        static void run(){
		System.out.println("In static");
                System.out.println("Static Y: "+y);
		System.out.println("Static End");
        }
        public static void main(String[] args){
                pro2 obj=new pro2();

                obj.fun();
		obj.run();		//static method can run by object
                run();
        }
}

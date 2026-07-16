class pro3{
	static{
		System.out.println("Static Block1");
	}
        void fun(){
                System.out.println("In Fun");
        }
        static void run(){
                System.out.println("In Run");
        }
        public static void main(String[] args){
                pro3 obj=new pro3();

                obj.fun();
                run();
        }
	static{
		System.out.println("Staitc Block2");
	}
}

class Demo11{

        Demo11(){
                System.out.println("In Non Paramatic Constructor");
        }

        Demo11(int x){
                System.out.println(x);
                System.out.println("In paramatic constructor");
		this();       //this() should be at first line of constructor otherwise error
        }

        public static void main(String[] args){
                Demo11 obj=new Demo11(10);
        }
}

	//Error: call to this must be first statement in constructor


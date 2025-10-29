class Demo12{

        Demo12(){
		this();		//Error:  recursive constructor invocation
                System.out.println("In Non Paramatic Constructor");
        }

        Demo12(int x){
                System.out.println(x);
                System.out.println("In paramatic constructor");
        }

        public static void main(String[] args){
                Demo12 obj=new Demo12();
        }
}

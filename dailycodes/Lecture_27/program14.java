class Demo14{

        Demo14(){
                this(10);       //this go to Demo14(int x) So, looping occur
                System.out.println("In Non Paramatic Constructor");
        }

        Demo14(int x){
		this();		//Error: this go to Demo14() So, looping occur
                System.out.println(x);
                System.out.println("In paramatic constructor");
        }

        public static void main(String[] args){
                Demo14 obj=new Demo14();
        }
}

		//Error:   recursive constructor invocation

class Demo9{

        Demo9(int x){
                System.out.println("X: "+x);
                System.out.println("In paramatic constructor");
        }
        public static void main(String[] args){
                Demo9 obj1=new Demo9();       //calling paramatric constructor (If paramer is not given Error)
        }

}

	/*
	  constructor Demo9 in class Demo9 cannot be applied to given types;
                Demo9 obj1=new Demo9();       //calling paramatric constructor (If paramer is not given Error)
                           ^
  			required: int
  			found: no arguments
  			reason: actual and formal argument lists differ in length */

interface AInter{
        default void run(){
                System.out.println("In run-A");
        }
}

interface BInter{
        void run();
}

class Demo implements AInter,BInter{
	
	public void run(){
		System.out.println("Ethe body dyvich lagen karan run BInter mede abstract ani AInter me default aahe");
	}
}

class Client{
        public static void main(String[] args){
                Demo obj=new Demo();
                obj.run();


        }
}

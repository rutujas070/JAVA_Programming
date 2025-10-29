interface AInter{
        default void run(){
                System.out.println("In run-A");
        }
}

interface BInter{
        default void run(){
                System.out.println("In run-B");
        }
}

class Demo implements AInter,BInter{
        
}

class Client{
        public static void main(String[] args){
                Demo obj=new Demo();
                obj.run();
           

        }
}

	//  class Demo inherits unrelated defaults for run() from types AInter and BInter

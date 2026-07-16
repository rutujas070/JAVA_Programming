interface Parent1{
      default void fun(){
              System.out.println("In default fun-parent1");
        }
}


interface Parent2{
        static void fun(){
              System.out.println("In default fun-parent1");
        }
}


class Demo implements Parent1,Parent2{

	

}

class Client{
        public static void main(String[] args){
                Demo obj= new Demo();
                obj.fun();	//In default fun-parent1
        }
}
    

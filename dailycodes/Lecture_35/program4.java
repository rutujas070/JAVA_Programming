class Action{
        void fun(int x){
                System.out.println("Int");
        }

        void fun(float x){
                System.out.println("Float");
        }

}
class Client{
        public static void main(String[] args){
                Action obj=new Action();

                obj.fun(10); 		//int
		obj.fun(10.5f);		//float
		obj.fun('A');		//int
//		obj.fun(A);      Error cant find Symboll
		
		//obj.fun(10.5);		//Error
		obj.fun(20l);		//float


        }
}

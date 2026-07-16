class parent{
        int x=10;
        parent(){
                System.out.println("This is parent constructor");
        }
        void disparent(){
                System.out.println(x);
        }
}
class child extends parent{
	int x=20;
        child(){
                System.out.println("This is child constructor");
        }
        void dischild(){
                System.out.println(x);
        }
}
class client{
        public static void main(String args[]){
                parent Pobj2=new parent();
                Pobj2.disparent();
	

                child Cobj2= new child();
                Cobj2.disparent();
                Cobj2.dischild();
        }
}

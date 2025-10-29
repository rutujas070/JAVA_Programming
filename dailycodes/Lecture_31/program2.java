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
        child(){
                System.out.println("This is child constructor");
        }
        void dischild(){
                System.out.println(x);
        }
}
class client{
        public static void main(String args[]){
                parent Pobj1= new parent();
                
                child Cobj1= new child();
                
        }
}

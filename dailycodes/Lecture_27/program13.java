class Demo13{

        Demo13(){
                this(10);      //allow this calling to paramatic constructor Demo(int x) 
                System.out.println("In Non Paramatic Constructor");
        }

        Demo13(int x){
                System.out.println(x);
                System.out.println("In paramatic constructor");
        }

        public static void main(String[] args){
                Demo13 obj=new Demo13();
        }
}

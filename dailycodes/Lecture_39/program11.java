//variable in interface

interface Demo{
        int x=10;
}

class Child implements Demo{
	
	void fun(){
		System.out.println(x);
	}

}

class Client{
        public static void main(String[] args){

                System.out.println(Demo.x);
		Child obj=new Child();
		obj.fun();

        }
}

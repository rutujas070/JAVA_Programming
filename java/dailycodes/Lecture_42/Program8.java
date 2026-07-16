// Annoymous Inner class

class Parent{
	void fun(){
		System.out.println("Parent - fun");
	}
}

class Client{
	public static void main(String[] args){
		Parent obj=new Parent(){
			void fun(){
				System.out.println("Client$1-fun");
			}
		};
		obj.fun();

		Parent obj2=new Parent(){
			
		};
		obj2.fun();
	}
}


//Lambda function

interface Parent{
	abstract void fun();
}

class Client{
	public static void main(String[] args){
		Parent obj=()-> System.out.println("In fun");
		obj.fun();
	}
}

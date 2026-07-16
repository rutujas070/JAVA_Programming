//variable in interface

interface Demo{
	int x=10;
}

interface Demo1{
	int x=20;
}

class child implements Demo,Demo1{

}

class Client{
	public static void main(String[] args){
	
		System.out.println(Demo.x);

	}
}

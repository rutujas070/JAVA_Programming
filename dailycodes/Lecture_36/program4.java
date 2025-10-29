class Demo{
	int fun(int x){
		System.out.println("int");
	}
}

class Child extends Demo{
	
	void fun(int y){
		System.out.println("void");
	}
}

class Client{
	public static void main(String[] srg){
		Demo obj= new Demo();

		obj.fun(10);
	}
}

//Error karan method overiding la method signiture sobat return type pan same lagto


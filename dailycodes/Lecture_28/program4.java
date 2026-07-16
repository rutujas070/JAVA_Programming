class Demo{
	static int x=10;
	public static void main(String[] args){
		System.out.println("Demo X: "+x);
		System.out.println(Demo.x);
	}
}

class Memo{
	//System.out.println(Demo.x);	Identifier expected Error
	public static void main(String[] args){
		System.out.println(x);	//cant find symball error
	}
}

class Demo{
	void fun(int x,float y){
		System.out.println("int-float");
	}

	void fun(float x,int y){
		System.out.println("float-int");
	}
}

class Client{
	public static void main(String[] args){
		Demo Dem=new Demo();

	//	Dem.fun(10,10);		//Error --- Ambiguty karan donikade match hoty

	}
}

class Demo{

	void fun(String x){
		System.out.println("String");
	}

	void fun(Object ob){
		System.out.println("Object");
	}
}
class Client{
	public static void main(String[] args){
		Demo D=new Demo();

		D.fun("Shashi");	//String  --- Exact match String aahe , Sring nasen tar Object

		D.fun(new Object());	//Object , String nahi chalnar karan parent child made nahi jat

		D.fun(null);	//String, null doni la chalte pan parent class child la priority deto.

	}
}

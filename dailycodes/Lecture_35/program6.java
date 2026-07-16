class Demo{
	void fun(String x){
		System.out.println("String");
	}
	void fun(StringBuffer sb){
		System.out.println("StringBuffer");
	}
}

class Client{
	public static void main(String[] args){
		Demo obj=new Demo();

		obj.fun("Rutu");	//String
		//obj.fun();		//Error --- no sutable method found for fun(), fun() he no argument aahe null nahiy null
		//sathi null lihav llagtaa

		obj.fun(new String("Rutu"));	//String
		obj.fun(new StringBuffer("Rutuja"));	//StringBuffer
		//obj.fun(null);	//Error --- Ambiguty because null donila pan chalte
		

		Object Obj="Rutuja";	//He chalta karan Object class saglycha parent classs aahe
		Object str=new StringBuffer("Rutuja");

	}
}

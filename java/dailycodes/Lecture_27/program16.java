class Demo16{
	Demo16(){             //Demo16(Demo16.this)
		System.out.println("In Demo16");	//In Demo16
		System.out.println(this);	//Demo16@4aa298b7
	}

	public static void main(String[] args){
		Demo16 obj=new Demo16();	// Internaly  --->  Demo16(obj)
		System.out.println(obj);	//Demo16@4aa298b7
	}
}

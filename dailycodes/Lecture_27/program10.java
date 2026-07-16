//We can call both paramatic and non paramatic constroctor by object using this


class Demo10{

	Demo10(){
		System.out.println("In Non Paramatic Constructor");
	}

	Demo10(int x){
		this();
		System.out.println(x);
		System.out.println("In paramatic constructor");
	}

	public static void main(String[] args){
		Demo10 obj=new Demo10(10);
	}
}


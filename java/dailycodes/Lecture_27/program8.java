class Demo8{
	Demo8(){
		System.out.println("Non paramatric Constructor");
	}

	Demo8(int x){
		System.out.println("X: "+x);
		System.out.println("In paramatic constructor");
	}
	public static void main(String[] args){
		Demo8 obj1=new Demo8();		//calling the non paramatic constructor

		Demo8 obj2=new Demo8(10);	//calling paramatric constructor (If paramer is not given Error
	}
}

class Demo{

	int x;
	int y;

	Demo(){
		System.out.println("No paramatarise cons");
	}
	Demo(int x){
		this.x=x;
		System.out.println(x);
	}
	Demo(int x,int y){
		System.out.println(x);
		System.out.println(y);
	}
}

class Demo1{
	public static void main(String[] args){
		Demo obj=new Demo();   //No pramatarise cons

		Demo obj1=new Demo(10);		//10

		//Demo obj2=new Demo(20.5);	//Error:  float value but above datatype is int

		Demo obj3=new Demo(30,40);     //30  40

	}
}

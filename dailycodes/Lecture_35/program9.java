class Demo{
	void fun(double x){
		System.out.println("Double");
	}

	void fun(double ... x){
		System.out.println("var-args");
	}
}

class Client{
	static public void main(String[] args){
		Demo d=new Demo();

		d.fun(10.5);	//Double
		d.fun(10);	//Double	--int-long-float-double
		d.fun('A');	//Double 	--char-int-long-float-double
		
		//var-args la saglyt kami priority aste

		d.fun();	//var-args
		d.fun(10,20);	//var-args 
	}
}


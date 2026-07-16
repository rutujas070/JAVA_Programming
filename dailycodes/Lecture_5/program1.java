class typeconDemo{
	public static void main(String[] args){
      		//int x=20.5;   //Error posible lossy conversion double-int..pan forcefully solve hoto.
		float y=10;
		int x=(int)20.5;
		double z=20;
		//boolean a=1;   //Error int can not be converted to boolean....can not solve forefully
		char b=39;
		//char c=false;   //Error
		System.out.println(x);
		System.out.println(y);
		System.out.println(z);
		//System.out.println(a);
		System.out.println(b);
		//System.out.println(c);
	}
}

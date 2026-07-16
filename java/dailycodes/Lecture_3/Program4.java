class floatDemo{
	public static void main(String[] args){
		float x=10.5f;
		//float xx=10.5d;         Error posible lossy conversion from double to float		
		float xx=(float)10.5d;
		double y=20.6;
		double z=20.5d;
		System.out.println(x);
		System.out.println(xx);
		System.out.println(y);
		System.out.println(z);
	}
}

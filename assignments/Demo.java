class Demo{
	
	int x = 30;
	int y=40;
	Demo(int x,int y){
		
		x = x;
		y = y;

		System.out.println(y);
		System.out.println(x);

		System.out.println(this.x);
		System.out.println(this.y);
	}
	
	public static void main(String[] args){
		Demo obj=new Demo(10,20);
	}
}

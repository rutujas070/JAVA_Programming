class assignDemo{
	public static void main(String[] args){
		byte x=10;
		short y=20;
		x=y;   //Error Possible lossy conversion 
		//can have capablity to store 20 but y has Dtype short and short can not fit in byte x has Dtype byte
		y=x;   //No Error because short can store byte.
		x=(byte)y;
		System.out.println(x);
	}
}

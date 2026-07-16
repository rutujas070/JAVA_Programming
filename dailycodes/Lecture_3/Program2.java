class longDemo{
	public static void main(String[] args){
		long x=2147483647;
		long x=2147483648;   //Integer number to large error
		 long x=2147483648L;   //Variable x is already define error
		 x=2147483648L;         //2147483648
		System.out.println(x);
	}
}

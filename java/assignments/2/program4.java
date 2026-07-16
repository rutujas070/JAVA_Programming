class C2W_Demo{
	public static void main(String[] args){
		int x=5;
		int y=3;
		System.out.println("Bitwise AND: "+x+" & "+y+" = "+(x&y));
		System.out.println("Bitwise OR: "+x+" | "+y+" = "+(x|y));
		System.out.println("Bitwise XOR: "+x+" ^ "+y+" = "+(x^y));
		System.out.println("Left Shift: "+x+" << "+y+" = "+(x<<1));
		System.out.println("Right Shift: "+x+" >> "+y+" = "+(x>>1));
	}
}

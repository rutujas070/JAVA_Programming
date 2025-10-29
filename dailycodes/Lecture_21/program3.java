class stringBuffer3{
	public static void main(String[] args){
		StringBuffer str1=new StringBuffer("Rutuja");
		StringBuffer str2=new StringBuffer("Rutuja");

		System.out.println(System.identityHashCode(str1));
		System.out.println(System.identityHashCode(str2));

	}
}

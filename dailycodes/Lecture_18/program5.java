class stringDemo{
	public static void main(String[] args){
		String str1="Rutuja";
		String str2=new String("Rutuja");
		String str3="Rutuja";
		String str4=new String("Rutuja");
		String str5="rutuja";
		
		System.out.println(str1==str2);   //false
		System.out.println(str2==str4);   //false
		System.out.println(str1==str3);   //true
		System.out.println(str1==str5);   //false
	}
}

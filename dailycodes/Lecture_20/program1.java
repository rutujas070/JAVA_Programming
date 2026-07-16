class stringDemo{
	public static void main(String[] args){
		String str1="C2W";
		String str2="ShashiBagal";
		String str3="Shashi";
		System.out.println(str3+"Bagal"==str2);       //false
		System.out.println(str3+"Bagal"=="ShashiBagal");   //false
		System.out.println(str3+"Bagal".equals("ShashiBagal"));   //Shashifalse
		System.out.println((str3+"Bagal").equals("ShashiBagal"));  //true
	}
}

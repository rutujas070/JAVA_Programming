class stringBuffer9{
	public static void main(String[] args){
		String str1=new String("Rutuja");
		String str2="   Shinde   ";
		String str3="rutuja";

		System.out.println(str1.length());

		System.out.println(str1.charAt(0));

		System.out.println(str1.indexOf('t'));

//		System.out.println(str1.compare("rutuja"));

		System.out.println(str1.replace('R','P'));

		System.out.println(str1.toLowerCase());

		System.out.println(str1.toUpperCase());

		System.out.println(str1.lastIndexOf('a'));

		System.out.println(str1.substring(3));

		System.out.println(str1.substring(1,3));

		System.out.println(str2);
		System.out.println(str2.trim());

		System.out.println(str1.equalsIgnoreCase(str3));
	}
}

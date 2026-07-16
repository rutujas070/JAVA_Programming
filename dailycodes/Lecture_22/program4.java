class stringDemo4{
	public static void main(String[] args){
		StringBuffer str=new StringBuffer("Rutuja");

		str.insert(5,"Shinde");
		System.out.println(str);

		str.delete(6,11);
		System.out.println(str);

		str.reverse();
		System.out.println(str);

		String str1=str.toString();
		System.out.println(str1);

		System.out.println(str.indexOf("t"));
		// indexOf la charactre chalat nahi tysathi dusri method aahe
		
		System.out.println(str.lastIndexOf("a"));
		
		str.replace(0,3,"p");
		System.out.println(str);

		System.out.println(str.substring(0,2));

	}
}

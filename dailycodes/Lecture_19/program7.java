class stringDemo{
	public static void main(String[] args){
		String str1="Rutuja";
		String str2="Shinde";
		String str3="RutujaShinde";
		String str4=str1+str2;
		System.out.println(System.identityHashCode(str3));
		System.out.println(System.identityHashCode(str4));
		//str4.intern();  //just scp var RutujaShinde ya obj. la visit karun yeto tych reference str4 make store nahi karat
		

		str4=str4.intern();
		System.out.println(str3==str4);
		System.out.println(System.identityHashCode(str4));
	}
}


class stringDemo{
	public static void main(String[] args){
		String str1="Rutuja";
		String str2="Shinde";
		String str3="RutujaShinde";
		String str4=str1+str2;

		System.out.println(str3==str4);
	}
}

	//OUTPUT--false
	// + can call to StringBuilder witch make new string in heap by concating two string,using .append() then .toString method 

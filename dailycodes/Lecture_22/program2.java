
class stringDemo2{
	public static void main(String[] args){
		String str1="Rutuja";
		String str2="Shinde";
		System.out.println(System.identityHashCode(str1));
		str1.concat(str2);
		System.out.println(System.identityHashCode(str1));
		System.out.println(System.identityHashCode(str2));
		System.out.println(str1);
		System.out.println(str2);
	}
}


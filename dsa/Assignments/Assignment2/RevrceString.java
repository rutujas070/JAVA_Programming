class ReverceString{
	void reverceString(StringBuffer str1){
		StringBuffer str2=str1.reverse();
		String str3=str2.toString();
		System.out.println(str3);
	}
}
class Client{
	public static void main(String[] args){
		StringBuffer str=new StringBuffer("Rutuja");
		ReverceString onj=new ReverceString();
		onj.reverceString(str);
	}
}

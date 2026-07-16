class stringDemo3{
	public static void main(String[] args){
		String str1="Rutuja";
		String str2="Shinde";
		System.out.println(str1+str2);   //RutujaShinde

      		//str1+str2;      //Error: not a Statement referance store nahi kelay aani s.o.p cha aaat pan nahi lihily

		str1=str1+str2;        //new object referance is store in str1
		System.out.println(str1); //RutujaShinde

		String str3=str1+str2;  //new object is created of str3  
		System.out.println(str3);   //RutujaShindeShinde
	}
}

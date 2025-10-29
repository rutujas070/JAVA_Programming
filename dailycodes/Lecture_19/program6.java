class stringDemo{
        public static void main(String[] args){
                String str1="Rutuja";
                String str2="Shinde";
                String str3="RutujaShinde";
                String str4=str1.concat(str2);
		str4.intern();
                System.out.println(str3==str4);   //false 
		//str4 just go and visit the str3(same content obj). And return to back location str4 dont stroe the referance of 
		//str3 witch has same content of str4
		
		str4=str4.intern();
		System.out.println(str3==str4);  //ture
		//str4 visit to scp and see object has same data then str4 start looking str3 reference in scp.

        }
}

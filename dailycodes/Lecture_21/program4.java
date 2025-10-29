class stringBuffer4{
        public static void main(String[] args){
                StringBuffer str1=new StringBuffer("Rutuja");
                StringBuffer str2=new StringBuffer("Rutuja");

                StringBuffer str3=str1+"Shinde";   //Error: String cant converted to StringBuffer
		System.out.println(str3);

        }
} 

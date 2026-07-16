class stringBuffer5{
        public static void main(String[] args){
                StringBuffer str1=new StringBuffer("Rutuja");
                StringBuffer str2=new StringBuffer("Rutuja");

		StringBuffer str3=str1+str2;  //Error:  bad operand types for binary operator '+'
                System.out.println(str3);

        }
}

class PalindromString{
        void reverceString(StringBuffer str1){
                String str2=str1.toString();
                String str3=str1.reverse().toString();
                System.out.println(str3);

		if(str2.equals(str3)){
			System.out.println("Palindrom");
		}else{
			System.out.println("Not palindrom");
		}
        }
}
class Palindrom{
        public static void main(String[] args){
                StringBuffer str=new StringBuffer("Rutuja");
                PalindromString onj=new PalindromString();
                onj.reverceString(str);
        }
}

class stringBuffer6{
        public static void main(String[] args){
                StringBuffer str1=new StringBuffer("Rutuja");
                StringBuffer str2=new StringBuffer("Rutuja");
		System.out.println(System.identityHashCode(str1));
                //StringBuffer str3=str1.concat(str2);  //Error: concat method string class chi aahe can not find symboll
		
		 str1=str1.append(str2);
                System.out.println(str1);
		System.out.println(System.identityHashCode(str1));

		//Same identityHashCode means StringBuffer is mutable data add kela tar navin object banat nahi

        }
}

class stringDemo{
        public static void main(String[] args){
                String str1="Rutuja";
                String str2="Shinde";
                String str3="RutujaShinde";
                String str4=str1.concat(str2);

                System.out.println(str3==str4);
        }
}

	//OUTPUT--false
	//.concat method internaly returen the new stirng. And we know new means obj is created on heap

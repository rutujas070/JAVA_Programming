class VowelConsonent{
	public static void main(String[] args){
		String str="Rutuja";
		String lower = str.toLowerCase();
		int Vcount=0;
		int Ccount=0;
		for(int i=0;i<str.length();i++){
			if(str.charAt(i)=='a' || str.charAt(i)=='e'||str.charAt(i)=='i'||str.charAt(i)=='o'||str.charAt(i)=='u'){
                             Vcount++;
			}else{
                             Ccount++;
                        }
		}
		System.out.println("Vowels are: "+Vcount+"Consonent are: "+Ccount);
	}
}
				

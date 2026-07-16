class stringBuffer7{
	public static void main(String[] args){
		StringBuffer str1=new StringBuffer();
		System.out.println(str1);
		System.out.println(str1.capacity());

		str1=str1.append("Core2Web");
		System.out.println(str1);
		System.out.println(str1.capacity());

		str1=str1.append("Incubators");
                System.out.println(str1);
                System.out.println(str1.capacity());

		str1=str1.append("Core2Web");
                System.out.println(str1);
                System.out.println(str1.capacity());

		str1=str1.append("Core2Web");
                System.out.println(str1);
                System.out.println(str1.capacity());

		str1=str1.append("Incubators");
                System.out.println(str1);
                System.out.println(str1.capacity());
	
	}
}

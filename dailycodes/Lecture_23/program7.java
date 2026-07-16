class pro7{
        int x=10;
        int y=10;
	int z=20;
        public static void main(String[] args){
		pro7 obj=new pro7();

                //System.out.println(System.identityHashCode(x));  //Error not satatic cant access form static 
		//System.out.println(System.identityHashCode(y));	 //Error same
		
		System.out.println(System.identityHashCode(obj.x));  	//1000
		System.out.println(System.identityHashCode(obj.y));  	//1000   both address are same because integer cache
		System.out.println(System.identityHashCode(obj.z));     //2000
        }
}

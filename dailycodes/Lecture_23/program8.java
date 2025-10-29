class pro8{
        int x=10;
        int y=10;
        int z=20;

	static int a=10;

        public static void main(String[] args){
                pro8 obj=new pro8();

                System.out.println(System.identityHashCode(obj.x));     //1000
                System.out.println(System.identityHashCode(obj.y));     //1000   both address are same because integer cache
                System.out.println(System.identityHashCode(obj.z));     //2000
        	System.out.println(System.identityHashCode(a));		//1000  same address as x, y due to integer cache
		System.out.println(System.identityHashCode(obj.a));	//1000
	}
}

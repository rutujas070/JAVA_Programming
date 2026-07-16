class pro9{
        int x=190;
        int y=190;
        int z=200;

        static int a=190;
	static int b=190;

        public static void main(String[] args){
                pro9 obj=new pro9();

                System.out.println(System.identityHashCode(obj.x));     //1000
                System.out.println(System.identityHashCode(obj.y));     //2000   
                System.out.println(System.identityHashCode(obj.z));     //3000
                System.out.println(System.identityHashCode(a));         //4000  
                System.out.println(System.identityHashCode(obj.a));     //5000
		System.out.println(System.identityHashCode(obj.b));     //6000

		//All has different address because values are out of range of Integer chache
        }
}

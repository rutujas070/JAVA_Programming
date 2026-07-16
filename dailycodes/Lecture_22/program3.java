class stringDemo3{
        public static void main(String[] args){
                StringBuffer str1=new StringBuffer("Rutuja");
                StringBuffer str2=new StringBuffer("Shinde");
                System.out.println(System.identityHashCode(str1));
                str1.append(str2);
                System.out.println(System.identityHashCode(str1));
                System.out.println(System.identityHashCode(str2));
                System.out.println(str1);
                System.out.println(str2);
        }
}

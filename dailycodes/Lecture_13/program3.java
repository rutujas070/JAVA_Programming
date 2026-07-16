class IntegerCahe2{
        public static void main(String[] args){
                Integer x=128;
                Integer y=128;
                System.out.println(System.identityHashCode(x));
                System.out.println(System.identityHashCode(y));
                if(x==y){
                        System.out.println("Equal");

                }else{
                        System.out.println("Not");
                }
        }

}

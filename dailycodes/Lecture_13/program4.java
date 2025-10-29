class IntegerCahe4{
        public static void main(String[] args){
                int x=125;
                Integer y=125;
                System.out.println(System.identityHashCode(x));
                System.out.println(System.identityHashCode(y));
                if(x==y){
                        System.out.println("Equal");

                }else{
                        System.out.println("Not");
                }
        }
}

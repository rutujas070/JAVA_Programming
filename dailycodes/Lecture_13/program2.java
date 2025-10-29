class IntegerCahe1{
        public static void main(String[] args){
                Integer x=128;
                Integer y=x;
               // System.out.println(System.identityHashCode(x));
                //System.out.println(System.identityHashCode(y));
                if(x==y){
                        System.out.println("Equal");

                }else{
                        System.out.println("Not");
                }
        }

}

	/*
	 1252169911
	 1252169911
	 Equal  */

class switchDemo{
        public static void main(String[] args){
                char x=65;
                switch(x){
                        case 65:
                                System.out.println("65");
                                break;
                        case 'A':
                                System.out.println("A");    //Error Duplicate value  'A' internaly 65 asto aani 65 alredy present
                                break;
                        case 66:
                                System.out.println("66");
                                break;
                        case 'B':
                                System.out.println("B");    //Error  Dupliate value  'B' internaly 66 asto aani 66 alredy present
                                break;
                        default:                                                                                                                                     System.out.println("Invalid Input");

                }
        }
}

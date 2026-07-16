class switchDemo{
        public static void main(String[] args){
                double x=5.5;
                switch((int)x){
                        case (int)4.5:
                                System.out.println("4.5");
                                break;
                        case (int)2.6:
                                System.out.println("2.6");
                                break;
                        case (int)5.5:
                                System.out.println("5.5");
                                break;
                        case (int)6.0:
                                System.out.println("4.0");
                                break;
                        default:                                                                                                                                     System.out.println("Invalid Input");

                }
        }
}
     		/*If we typecasting then initial no should different like 4.4 and 4.5 it consider 4 only 
                in int so duplicate value error*/

class switchDemo{
        public static void main(String[] args){
                double x=5.5;
                switch(x){
                        case 4.5:
                                System.out.println("4.5");
				break;
                        case 2.6:
                                System.out.println("2.6");
                                break;
                        case 5.5:
                                System.out.println("5.5");
                                break;
                        case 4.0:
                                System.out.println("4.0");
                                break;
			default:                                                                                                                                     System.out.println("Invalid Input");

                }
        }
}

		//Error switch dont accept double value but we can typecast it

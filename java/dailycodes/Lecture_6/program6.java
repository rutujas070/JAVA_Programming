class switchDemo{
        public static void main(String[] args){
                int x=5;
                switch(x){
                        default:                                                                                                                                     System.out.println("Invalid Input");
                        case 1:
                                System.out.println("one");    
                           
                        case 2:
                                System.out.println("two");
                                break;
                        case 3:
                                System.out.println("three");
                                break;
                        case 4:
                                System.out.println("four");
                                break;

                }
        }
}
                 //After one there is no break and after default ther is not break so
                //Output... Invalid Input and one and two
                //After to it stop because break

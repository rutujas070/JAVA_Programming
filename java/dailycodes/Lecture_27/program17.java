class Demo17{
        Demo17(this){           //Error
                System.out.println("In Demo16");      
                System.out.println(this);       
        }

        public static void main(String[] args){
                Demo17 obj=new Demo17(this);        
                System.out.println(obj);      
        }
}

		//Error: illegal start of type

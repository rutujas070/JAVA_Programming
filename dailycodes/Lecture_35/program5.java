class Action{

	short z=10;

        void fun(short x){
                System.out.println("Short");
        }

        void fun(short x, int y){
                System.out.println(x+y);
	}

}
class Client{
        public static void main(String[] args){
                Action obj=new Action();
		System.out.println(obj.z);

                obj.fun('A');
                obj.fun(10,20);

        }
}

/*
 *	Why error to obj.fun(10,20)
 *
 * In Java, integer literals like 10 and 20 are treated as int by default. So when you call obj.fun(10, 20);, the compiler treats this as fun(int, int), but such a method does not exist in your class.

Now, Java tries to find a matching overloaded method. The closest is:

void fun(short x, int y)

But for that, 10 must be converted from int to short, and Java does not do this automatically in method invocation, because it would be a narrowing conversion (which can be lossy).

Even though the value 10 fits within a short, Java does not automatically downcast an int literal to short unless you explicitly tell it.
*/

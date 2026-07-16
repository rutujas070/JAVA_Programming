//Thread Group

class MyThread extends Thread{
	MyThread(ThreadGroup tg,String str){
		super(tg,str);
	}
}
class Client7{
	public static void main(String[] args){
		ThreadGroup tg=new ThreadGroup("C2W");
		ThreadGroup tg2=new ThreadGroup(tg,"Incubarot");
		ThreadGroup tg3= new ThreadGroup("Rutu");

		MyThread t1=new MyThread(tg,"Java");
		System.out.println(t1.getThreadGroup());
		System.out.println(t1.getName());

		MyThread t2=new MyThread(tg2,"Flutter");
		System.out.println(t2.getThreadGroup());
		System.out.println(t2.getName());

		MyThread t3=new MyThread(tg3,"Shinde");
		System.out.println(t3.getThreadGroup());
		System.out.println(t3.getName());
	}
}

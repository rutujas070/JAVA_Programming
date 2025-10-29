//Thread Priority

class MyThread extends Thread{
	MyThread(){

	}

	MyThread(String name){
		super(name);
	}
	public void run(){
		System.out.println(getName());
	}
}
class Client{
	public static void main(String[] args){
		MyThread t1=new MyThread("Core");

		MyThread t2=new MyThread();

		t1.start();
		t2.start();

		t1.setPriority(7);
		t2.setPriority(10);
	
	}
}

		

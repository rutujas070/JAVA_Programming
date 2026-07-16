
class MyThread implements Runnable{
	public void run(){
		System.out.println("In Run");
	}
}

class Client{
	public static void main(String[] args){
		MyThread mt=new MyThread();
		Thread t1=new Thread(mt);
		t1.start();
	}
}

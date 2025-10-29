//making thread with runable and join

class MyThread implements Runnable{
	public void run(){
		System.out.println(Thread.currentThread().getName());
		try{
			Thread.sleep(20000);
		}catch(Exception e){
		}
	}
}

class Client1{
	public static void main(String[] args)throws InterruptedException{
		MyThread mt=new MyThread();
		Thread t1=new Thread(mt);
		t1.start();
		t1.join();
		System.out.println(Thread.currentThread().getName());
	}
}

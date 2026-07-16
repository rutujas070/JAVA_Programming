//Join-Deadlock condition happend here ...if all comment a uncomment
class MyThread extends Thread{
	//static Thread mainThread=null;
	public void run(){
		try{
			for(int i=0;i<10;i++){
				System.out.println(Thread.currentThread().getName());
	//			mainThread.join();
				Thread.sleep(2000);
			}
		}catch(InterruptedException ie){
		}
	}
}

class Client1{
	public static void main(String[] args) throws InterruptedException{
	//	MyThread.mainThread=Thread.currentThread();
		MyThread mt=new MyThread();
		mt.start();
		mt.join();
		for(int i=1;i<10;i++){
			System.out.println(Thread.currentThread().getName());
		}
	}
}

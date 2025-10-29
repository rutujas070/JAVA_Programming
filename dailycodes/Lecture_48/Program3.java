//Interapt

class MyThread extends Thread{
	public void run(){
		while(true){
			System.out.println(getName());
			if(Thread.interrupted()){
				System.out.println("Interupted Occured....");
				break;
			}
		}
	}
}

class Client3{
	public static void main(String[] args) throws InterruptedException{
		MyThread t1=new MyThread();
		t1.start();
		t1.interrupt();
		Thread.sleep(20000);
		
	}
}

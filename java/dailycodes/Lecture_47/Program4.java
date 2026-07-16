//Join
//
class MyThread extends Thread{
	public void run(){
		
		System.out.println(Thread.currentThread().getName());
	}
}
class Client{
	public static void main(String[] args){
		MyThread mt=new MyThread();
		mt.start();
		try {
            		mt.join();  
        	} catch (InterruptedException e) {
            		e.printStackTrace();
        	}
		for(int i=0;i<=10;i++){
			System.out.println(Thread.currentThread().getName());
		}
	}
}

//Thread-Pool

class MyThread extends Thread{
	public void run(){
		while(true){
			System.out.println(getName());
                try{
                        Thread.sleep(2000);
                }catch(InterruptedException ie){
                        ie.printStackTrace();
                        //ie.getMessage();
                        //ie.toString();
                        break;
                }
	}
}
}

class Client4{
	public static void main(String[] args)throws InterruptedException{
		MyThread mt=new MyThread();
		mt.start();
		Thread.sleep(2000);
		mt.interrupt();
	}
}

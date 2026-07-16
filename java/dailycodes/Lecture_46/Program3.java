class MyThread extends Thread{
	public void run(){
		System.out.println("In run: "+getName());
	}
}

class Client{
	public static void main(String[] args){
		MyThread t1=new MyThread();
		t1.setName("Core2web");
		t1.start();

		MyThread t2=new MyThread();
		t2.setName("Incubator");
		t2.start();
	}
}

//sheduleThreasPool
import java.util.concurrent.*;
class ThreadTask extends Thread{
	int taskCount;
	ThreadTask(int taskCount){
		this.taskCount=taskCount;
	}
	public void run(){
		System.out.println("Task no: "+taskCount+" Start with: "+Thread.currentThread().getName());
		try{
			Thread.sleep(20000);
		}catch(InterruptedException ie){
		}
		System.out.println("Task no: "+taskCount+" Ends with: "+Thread.currentThread().getName());
	}
}

class Client6{
	public static void main(String[] args){
		ScheduledExecutorService executor=Executors.newScheduledThreadPool(3);
		for(int i=1;i<=5;i++){
			ThreadTask task=new ThreadTask(i);
			executor.schedule(task,5,TimeUnit.SECONDS);
		}
		executor.shutdown();
	}
}

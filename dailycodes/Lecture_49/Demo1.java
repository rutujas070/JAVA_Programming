public class Demo1 extends Thread{
    Demo1(ThreadGroup tg,String str){
        super(tg,str);
    }
}

class Client{
    public static void main(String[] args){
        ThreadGroup tg=new ThreadGroup("C@W");
        ThreadGroup tg2=new ThreadGroup(tg,"Incubator");
        ThreadGroup tg3=new ThreadGroup("Rutu");

        Demo1 t1=new Demo1(tg,"Java");
        System.out.println(t1.getThreadGroup());
        System.out.println(t1.getName());

        Demo1 t2=new Demo1(tg2,"Flutter");
        System.out.println(t2.getThreadGroup());
        System.out.println(t2.getName());

        Demo1 t3=new Demo1(tg3,"Shinde");
        System.out.println(t3.getThreadGroup());
        System.out.println(t3.getName());

        
    }
}
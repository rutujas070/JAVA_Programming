import defaultaccess.*;

class Demochild extends Demo{

	Demochild(){
		System.out.println("In child");
	}
}


class client{
	public static void main(String[] args){
		Demo obj=new Demo();
		Demochild obj1=new Demochild();
	}
}

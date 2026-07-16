interface Parent{
	abstract void fun();
}
class Client{
	public static void main(String[] args){
		Parent obj=new Parent(){
			public void fun(){
				System.out.println("In fun");
			}
		};
		obj.fun();
	}
}

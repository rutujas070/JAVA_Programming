class Action{
	void add(int x,int y){
		System.out.println(x+y);
	}
	void add(int x, int y, int z){
		System.out.println(x+y+z);
	}
}
class client{
	public static void main(String[] args){
		Action A=new Action();

		A.add(10,20);
		A.add(10,20,30);
	}
}

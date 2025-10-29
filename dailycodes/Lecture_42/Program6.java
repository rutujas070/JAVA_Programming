// Static Inner class

class Outer{
	static class Inner{
		void disp(){
			System.out.println("In Inner-disp");
		}
	}
}
class Client{
	public static void main(String[] args){
		Outer.Inner obj=new Outer.Inner(); //no need to create obj of outer class because inner class is static /acces by calass name directly
		obj.disp();
	}
}

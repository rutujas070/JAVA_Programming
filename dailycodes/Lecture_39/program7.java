interface Parent1{
	void fun();
}


interface Parent2{
	void fun();
}


class Demo implements Parent1,Parent2{
	
	public void fun(){
		System.out.println("In fun");
	}

}
	//  No Error

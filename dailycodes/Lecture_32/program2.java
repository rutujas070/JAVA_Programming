class BMW{
	int year;
	String country;

	BMW(int year,String country){
		this.year=year;
		this.country=country;
		System.out.println("In the BMW");
	}
	void dispBMw(){
		System.out.println("Year: "+year);
		System.out.println("Country: "+country);
	}
}

class Series7 extends BMW{
	String modelName;
	Series7(int year, String country, String modelName){
		super(year,country);
		this.modelName=modelName;
		System.out.println("In the Series7");
	}
	void dispSeries7(){
		dispBMw();
		System.out.println("Modelname: "+modelName);
	}
}
class client{
	static public void main(String[] args){
		Series7 S= new Series7(1906,"German","7040d");
		S.dispSeries7();
		S.dispBMw();
	}
}

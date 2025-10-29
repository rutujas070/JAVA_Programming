class BMW{
	int foundation_year=1909;
	String foundation_country="Garmany";

	BMW(){
		System.out.println("The ultimate driving machine");
	}

	void dispBMW(){
		System.out.println("foundationyear "+foundation_year);
		System.out.println("foundationcountry "+foundation_country);
	}
}
class Series7 extends BMW{
	String modelNumber="7040d";
	Series7(){
		System.out.println("Luxurious Driving");
	}
	void dispSeries7(){
		System.out.println("Modelnumber "+modelNumber);
	}
}
class client{
	static public void main(String[] args){
		Series7 seri=new Series7();
		seri.dispBMW();
		seri.dispSeries7();
	
			
		BMW obj=new Series7();
		obj.dispBMW();
//		obj.dispSeries7();


		/*Series7 S=new BMW();
		S.dispBMW();
		S.dispSeries7();*/
	}
}

class ReverceAdvance{	
	void reverceArry(int[] array){
		int n=(array.length-1);
		for(int i=0;i<(array.length)/2;i++){
			int m=(n%(array.length));
			int temp=array[m];
			array[m]=array[i];
			array[i]=temp;
			n--;
		}
		for(int i=0;i<array.length;i++){
			System.out.print(array[i]+" ");
		}
	}
}
class Client{
	public static void main(String[] args){
		int[] array=new int[]{2,4,5,7,3,9};
		for(int i=0;i<array.length;i++){
                        System.out.print(array[i]+" ");
                }
		System.out.println();
		ReverceAdvance obj=new ReverceAdvance();
		obj.reverceArry(array);
	}
}


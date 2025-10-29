import java.io.*;
class Ques4{
	public static void main(String[] args)throws IOException{
		BufferedReader br=new BufferedReader(new InputStreamReader(System.in));
		System.out.println("Enter Array Size: ");
		int size=Integer.parseInt(br.readLine());
		System.out.println("Enter Array Elements:");
		int arr[]=new int[size];
		boolean isFound=false;
		for(int i=0;i<size;i++){
			arr[i]=Integer.parseInt(br.readLine());
		}
		System.out.println("Enter the element you want to search: ");
		int num=Integer.parseInt(br.readLine());
		for(int i=0;i<size;i++){
			if(num==arr[i]){
				isFound=true;
				break;
			}
		}
		if(isFound){
			System.out.println("Element is found");
		}else{
			System.out.println("Element is not found");
		}
	}
}

import java.io.*;
class IODemo{
	public static void main(String[] args)throws IOException{
		//InputStreamReader irs=new InputStreamReader(System.in);
		BufferedReader br=new BufferedReader(System.in);
		System.out.println("Enter the number: ");
		int x=Integer.parseInt(br.readLine());
		System.out.println(x);
		System.out.println("Enter the number: ");
                float y=Float.parseFloat(br.readLine());
                System.out.println(y);
		System.out.println("Enter the number: ");
                char z=(char)br.read();
	        br.skip(1);	
                System.out.println(z);
		System.out.println("Enter the number: ");
                char w=br.readLine().charAt(0);
                System.out.println(w);

	}
}

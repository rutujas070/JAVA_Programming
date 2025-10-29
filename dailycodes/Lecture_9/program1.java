import java.io.*;
class IODemo{
	public static void main(String[] args)throws IOException{
		InputStreamReader isr=new InputStreamReader(System.in);
		BufferedReader br=new BufferedReader(isr);
		int num1=Integer.parseInt(br.readLine());
		System.out.println("Int is: "+num1);
		char intNum=(char)br.read();
		System.out.println("intcahr"+intNum);
		char num2=br.readLine().charAt(0);
 		System.out.println("Char is: "+num2); 
		/*String srt=br.readLine();
		System.out.println("String is: "+srt);
		/*int ch=br.read();
		System.out.println(ch);*/
		
     
	}
}

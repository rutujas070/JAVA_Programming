import java.io.*;
class IODemo{
        public static void main(String[] args)throws IOException{
                //InputStreamReader isr=new InputStreamReader(System.in);
                BufferedReader br=new BufferedReader(System.in);
                int num1=Integer.parseInt(br.readLine());
                System.out.println("Int is: "+num1);
        }
}

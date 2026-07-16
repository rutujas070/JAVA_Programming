import java.io.*;
class Ques5{
        public static void main(String[] args)throws IOException{
                BufferedReader br=new BufferedReader(new InputStreamReader(System.in));
                System.out.println("Enter Array Size: ");
                int size=Integer.parseInt(br.readLine());
                System.out.println("Enter Array Elements:");
                int arr[]=new int[size];
                int sum=0;
                for(int i=0;i<size;i++){
                        arr[i]=Integer.parseInt(br.readLine());
                }
                for(int i=0;i<size;i++){
                       sum=sum+arr[i];
                }
                System.out.println("Sum of array element is: "+sum);
        }
}

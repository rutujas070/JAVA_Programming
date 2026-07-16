//Sum of all subarray time compl=O(n^3) space=O(1)

public class SubArrySum {
    public static void main(String[] args) {
        int arr[]=new int[]{2,8,9};
        for(int i=0;i<arr.length;i++){
            for(int j=i;j<arr.length;j++){
                int sum=0;
                for(int k=i;k<=j;k++){
                    sum=sum+arr[k];
                    System.out.print(arr[k]+" ");
                }
                System.out.print("---"+sum);
                System.out.println();
            }
        }
    }
}

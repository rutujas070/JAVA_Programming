//fins the sum of all subarray sum time=O(n^2) space=O(1)

public class SumOfSubArraySum {
    public static void main(String[] args) {
        int arr[]=new int[]{2,8,9};
        int sumOfAllSubArrySum=0;
        for(int i=0;i<arr.length;i++){
            int sum=0;
            for(int j=i;j<arr.length;j++){
                sum+=arr[j];
                System.out.println(arr[j]+"---"+sum);
                sumOfAllSubArrySum+=sum;
            }
        }
        System.out.println("Sum of all subarray sum is: "+sumOfAllSubArrySum);
    }
}

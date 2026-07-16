//sum of all subarry using carry forward approach time com=O(n^2) space=O(1)

public class SubArraySumByCarryFor {
    public static void main(String[] args) {
        int arr[]=new int[]{2,8,9};
        for(int i=0;i<arr.length;i++){
            int sum=0;
            for(int j=i;j<arr.length;j++){
                sum+=arr[j];
                System.out.println(arr[j]+"---"+sum);
            }
        }
    }
}

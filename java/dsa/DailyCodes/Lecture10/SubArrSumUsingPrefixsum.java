//Sum of all subarray time compl=O(n^2) space=O(n)

public class SubArrSumUsingPrefixsum {
    public static void main(String[] args) {
        int arr[]=new int[]{2,8,9};
        int prifixsum[]=new int[arr.length];
        prifixsum[0]=arr[0];
        for(int i=1;i<arr.length;i++){
            prifixsum[i]=prifixsum[i-1]+arr[i];
        }
        for(int j=0;j<arr.length;j++){
            int sum=0;
            for(int k=j;k<arr.length;k++){
                if(j==0){
                    sum=prifixsum[k];
                }else{
                    sum=prifixsum[k]-prifixsum[j-1];
                }
                System.out.println(sum);
            }
            
        }
    }
}

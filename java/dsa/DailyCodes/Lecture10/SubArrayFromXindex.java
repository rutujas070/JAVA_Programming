//Print all subarray starting from a index using carry forward approach

public class SubArrayFromXindex {
    public static void main(String[] args) {
        int arr[]=new int[]{7,3,2,-1,6,8,2,5};
        int sum=0;
        for(int i=4;i<arr.length;i++){
            sum+=arr[i];
            System.out.print(sum);        
        }

    }
    
}

public class BinarrySort {
    public static void main(String[] args) {
        int arr[]=new int[]{2,23,33,43,56,78,98,99};
        int start=0;
        int key=33;
        int end=arr.length-1;
        int mid=(start+end)/2;
        while(start<=end){
            mid=(start+end)/2;
            if(arr[mid]==key){
                System.out.println("Found item at: "+mid );
                break;
            }else if(arr[mid]>key){
               // start=0;
                end=mid-1;
            }else{
                start=mid+1;
                //end=arr.length-1;
            }

        }
    }
}

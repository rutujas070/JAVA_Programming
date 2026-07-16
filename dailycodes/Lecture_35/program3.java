class Action{
        void add(int x, float y){
                System.out.println(x+y);
        }

        void add(float x, int y){
                System.out.println(x+y);
        }

}
class Client{
        public static void main(String[] args){
                Action obj=new Action();

                obj.add(10,10);

        }
}

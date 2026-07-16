import java.util.*;

public class SquareRoot {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a number: ");
        double num = sc.nextDouble();

        if (num < 0) {
            System.out.println("Negative number..");
        } else {
            double result = Math.sqrt(num);
            System.out.println("Square root of " + num + " = " + result);
        }
    }
}


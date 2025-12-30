import java.security.SecureRandom;
import java.util.Scanner;

public class PasswordGenerator {

    // Define character pools
    private static final String LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
    private static final String UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    private static final String NUMBERS = "0123456789";
    private static final String SPECIAL_CHARS = "!@#$%^&*()-_=+[]{}|;:,.<>?";

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        
        System.out.println("--- Secure Random Password Generator ---");

        // 1. Get Password Length
        int length = 0;
        while (true) {
            System.out.print("Enter desired password length (min 1): ");
            if (scanner.hasNextInt()) {
                length = scanner.nextInt();
                if (length > 0) break;
            } else {
                scanner.next(); // clear invalid input
            }
            System.out.println("Please enter a valid positive number.");
        }

        // 2. Get User Preferences
        System.out.println("\nAnswer Y for Yes, any other key for No.");
        
        boolean useLower = getUserConsent(scanner, "Include lowercase letters? (a-z): ");
        boolean useUpper = getUserConsent(scanner, "Include uppercase letters? (A-Z): ");
        boolean useDigits = getUserConsent(scanner, "Include numbers? (0-9): ");
        boolean useSpecial = getUserConsent(scanner, "Include special characters? (!@#$): ");

        // 3. Generate and Display Password
        try {
            String password = generatePassword(length, useLower, useUpper, useDigits, useSpecial);
            System.out.println("\n---------------------------------");
            System.out.println("Generated Password: " + password);
            System.out.println("---------------------------------");
        } catch (IllegalArgumentException e) {
            System.out.println("\nError: " + e.getMessage());
        }

        scanner.close();
    }

    /**
     * Helper method to get simple Y/N input from user
     */
    private static boolean getUserConsent(Scanner scanner, String prompt) {
        System.out.print(prompt);
        String input = scanner.next().trim();
        return input.equalsIgnoreCase("Y") || input.equalsIgnoreCase("YES");
    }

    /**
     * Core logic to generate the password string
     */
    public static String generatePassword(int length, boolean lower, boolean upper, boolean digits, boolean special) {
        StringBuilder validChars = new StringBuilder();
        
        // Append selected character sets to the pool
        if (lower) validChars.append(LOWERCASE);
        if (upper) validChars.append(UPPERCASE);
        if (digits) validChars.append(NUMBERS);
        if (special) validChars.append(SPECIAL_CHARS);

        // Validation: Ensure at least one set is selected
        if (validChars.length() == 0) {
            throw new IllegalArgumentException("You must select at least one character type to generate a password.");
        }

        SecureRandom random = new SecureRandom();
        StringBuilder password = new StringBuilder();

        // Randomly pick characters from the validChars pool
        for (int i = 0; i < length; i++) {
            int randomIndex = random.nextInt(validChars.length());
            password.append(validChars.charAt(randomIndex));
        }

        return password.toString();
    }
}
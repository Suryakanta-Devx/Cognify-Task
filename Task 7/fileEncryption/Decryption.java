import java.io.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Scanner;

public class Decryption {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.println("--- Robust File Encryption/Decryption ---");
        System.out.println("1. Encrypt File");
        System.out.println("2. Decrypt File");
        System.out.print("Select option: ");

        int choice = -1;
        if (scanner.hasNextInt()) {
            choice = scanner.nextInt();
        }
        scanner.nextLine(); // FIX: Consume the leftover "Enter" key

        if (choice != 1 && choice != 2) {
            System.out.println("Invalid selection.");
            return;
        }

        // 1. Get File Paths safely
        System.out.print("Enter Input File Name (e.g., text.txt): ");
        String inFile = scanner.nextLine().trim(); // Trim removes accidental spaces

        // Verify file exists immediately
        File f = new File(inFile);
        if (!f.exists() || f.isDirectory()) {
            System.out.println("ERROR: File '" + inFile + "' not found in this folder.");
            System.out.println("Tip: Make sure the file exists and you typed the name correctly.");
            return;
        }

        System.out.print("Enter Output File Name (e.g., result.txt): ");
        String outFile = scanner.nextLine().trim();

        // 2. Get Key
        System.out.print("Enter Shift Key (e.g., 5): ");
        int key = 0;
        if (scanner.hasNextInt()) {
            key = scanner.nextInt();
        } else {
            System.out.println("Invalid key. Exiting.");
            return;
        }

        // Adjust key for decryption
        if (choice == 2) {
            key = -key;
        }

        // 3. Process
        if (processFile(inFile, outFile, key)) {
            System.out.println("\n------------------------------------------------");
            System.out.println("SUCCESS! File saved as: " + outFile);
            System.out.println("------------------------------------------------");
        } else {
            System.out.println("\nFAILED. Could not process file.");
        }
        
        scanner.close();
    }

    public static boolean processFile(String inputPath, String outputPath, int key) {
        // We use Paths and Files (Java 7+) for safer UTF-8 handling
        Path inPath = Paths.get(inputPath);
        Path outPath = Paths.get(outputPath);

        try (BufferedReader reader = Files.newBufferedReader(inPath, StandardCharsets.UTF_8);
             BufferedWriter writer = Files.newBufferedWriter(outPath, StandardCharsets.UTF_8)) {

            int charCode;
            while ((charCode = reader.read()) != -1) {
                char character = (char) charCode;

                // We encrypt letters and symbols, but keep newlines intact to preserve formatting
                if (character != '\n' && character != '\r') {
                    // Perform the shift
                    char encrypted = (char) (character + key);
                    writer.write(encrypted);
                } else {
                    writer.write(character);
                }
            }
            return true;

        } catch (IOException e) {
            System.out.println("Error details: " + e.getMessage());
            return false;
        }
    }
}
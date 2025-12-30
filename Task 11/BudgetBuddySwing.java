import javafx.application.Application;
import javafx.beans.property.SimpleDoubleProperty;
import javafx.beans.property.SimpleStringProperty;
import javafx.collections.FXCollections;
import javafx.collections.ObservableList;
import javafx.geometry.Insets;
import javafx.geometry.Pos;
import javafx.scene.Scene;
import javafx.scene.control.*;
import javafx.scene.control.cell.PropertyValueFactory;
import javafx.scene.layout.*;
import javafx.scene.paint.Color;
import javafx.scene.text.Font;
import javafx.scene.text.FontWeight;
import javax.stage.Stage;

public class BudgetBuddy extends Application {

    private TableView<Expense> table = new TableView<>();
    private ObservableList<Expense> data = FXCollections.observableArrayList(
            new Expense("Groceries", 45.50, "Food"),
            new Expense("Netflix", 12.99, "Entertainment"),
            new Expense("Bus Ticket", 2.50, "Transport")
    );

    public static void main(String[] args) {
        launch(args);
    }

    @Override
    public void start(Stage primaryStage) {
        // --- UI COMPONENT: Header ---
        Label titleLabel = new Label("BudgetBuddy Tracker");
        titleLabel.setFont(Font.font("Segoe UI", FontWeight.BOLD, 24));
        titleLabel.setTextFill(Color.WHITE);

        HBox header = new HBox(titleLabel);
        header.setAlignment(Pos.CENTER);
        header.setPadding(new Insets(20));
        header.setStyle("-fx-background-color: #2c3e50;");

        // --- UI COMPONENT: Table View ---
        TableColumn<Expense, String> nameCol = new TableColumn<>("Expense Name");
        nameCol.setMinWidth(200);
        nameCol.setCellValueFactory(new PropertyValueFactory<>("name"));

        TableColumn<Expense, Double> amountCol = new TableColumn<>("Amount ($)");
        amountCol.setMinWidth(100);
        amountCol.setCellValueFactory(new PropertyValueFactory<>("amount"));

        TableColumn<Expense, String> categoryCol = new TableColumn<>("Category");
        categoryCol.setMinWidth(150);
        categoryCol.setCellValueFactory(new PropertyValueFactory<>("category"));

        table.setItems(data);
        table.getColumns().addAll(nameCol, amountCol, categoryCol);
        table.setColumnResizePolicy(TableView.CONSTRAINED_RESIZE_POLICY);

        // --- UI COMPONENT: Input Form ---
        TextField nameInput = new TextField();
        nameInput.setPromptText("Name (e.g., Coffee)");
        nameInput.setMinWidth(150);

        TextField amountInput = new TextField();
        amountInput.setPromptText("Amount");
        amountInput.setMinWidth(100);

        ComboBox<String> categoryInput = new ComboBox<>();
        categoryInput.getItems().addAll("Food", "Transport", "Entertainment", "Utilities", "Other");
        categoryInput.setPromptText("Category");

        // --- EVENT HANDLING: Buttons ---
        Button addButton = new Button("Add");
        addButton.setStyle("-fx-background-color: #27ae60; -fx-text-fill: white; -fx-font-weight: bold;");
        addButton.setOnAction(e -> addExpense(nameInput, amountInput, categoryInput));

        Button deleteButton = new Button("Delete Selected");
        deleteButton.setStyle("-fx-background-color: #c0392b; -fx-text-fill: white; -fx-font-weight: bold;");
        deleteButton.setOnAction(e -> deleteExpense());

        HBox inputBox = new HBox(10);
        inputBox.setPadding(new Insets(15));
        inputBox.setAlignment(Pos.CENTER);
        inputBox.getChildren().addAll(nameInput, amountInput, categoryInput, addButton, deleteButton);
        inputBox.setStyle("-fx-background-color: #ecf0f1; -fx-border-color: #bdc3c7; -fx-border-width: 1px 0 0 0;");

        // --- LAYOUT: BorderPane ---
        BorderPane layout = new BorderPane();
        layout.setTop(header);
        layout.setCenter(table);
        layout.setBottom(inputBox);

        // --- SCENE SETUP ---
        Scene scene = new Scene(layout, 700, 500);
        primaryStage.setTitle("BudgetBuddy - JavaFX Demo");
        primaryStage.setScene(scene);
        primaryStage.show();
    }

    // --- LOGIC: Event Handlers ---
    private void addExpense(TextField nameInput, TextField amountInput, ComboBox<String> categoryInput) {
        try {
            String name = nameInput.getText();
            double amount = Double.parseDouble(amountInput.getText());
            String category = categoryInput.getValue();

            if (name.isEmpty() || category == null) {
                showAlert("Validation Error", "Please fill in all fields.");
                return;
            }

            Expense expense = new Expense(name, amount, category);
            data.add(expense);

            // Clear inputs
            nameInput.clear();
            amountInput.clear();
            categoryInput.getSelectionModel().clearSelection();
        } catch (NumberFormatException e) {
            showAlert("Input Error", "Amount must be a number (e.g., 10.50)");
        }
    }

    private void deleteExpense() {
        Expense selectedItem = table.getSelectionModel().getSelectedItem();
        if (selectedItem != null) {
            data.remove(selectedItem);
        } else {
            showAlert("Selection Error", "Please select an item to delete.");
        }
    }

    private void showAlert(String title, String message) {
        Alert alert = new Alert(Alert.AlertType.WARNING);
        alert.setTitle(title);
        alert.setHeaderText(null);
        alert.setContentText(message);
        alert.showAndWait();
    }

    // --- MODEL CLASS ---
    public static class Expense {
        private final SimpleStringProperty name;
        private final SimpleDoubleProperty amount;
        private final SimpleStringProperty category;

        public Expense(String name, double amount, String category) {
            this.name = new SimpleStringProperty(name);
            this.amount = new SimpleDoubleProperty(amount);
            this.category = new SimpleStringProperty(category);
        }

        public String getName() { return name.get(); }
        public double getAmount() { return amount.get(); }
        public String getCategory() { return category.get(); }
    }
}
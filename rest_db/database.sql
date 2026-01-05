DROP DATABASE IF EXISTS restaurantdb;
CREATE DATABASE restaurantdb;
USE restaurantdb;

/* --- TABLES --- */

CREATE TABLE MenuCategory (
    CategoryID INT PRIMARY KEY AUTO_INCREMENT,
    CategoryName VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE Customer (
    CustomerID      INT PRIMARY KEY AUTO_INCREMENT,
    FirstName       VARCHAR(50)  NOT NULL,
    LastName        VARCHAR(50)  NOT NULL,
    Phone           VARCHAR(20),
    Email           VARCHAR(100) UNIQUE
);

CREATE TABLE `Table` (
    TableID         INT PRIMARY KEY AUTO_INCREMENT,
    TableNumber     INT NOT NULL,
    Capacity        INT NOT NULL,
    Status          ENUM('Available', 'Reserved', 'Occupied') NOT NULL DEFAULT 'Available'
);

CREATE TABLE MenuItem (
    MenuItemID      INT PRIMARY KEY AUTO_INCREMENT,
    CategoryID      INT,
    ItemName        VARCHAR(100) NOT NULL,
    Description     VARCHAR(255),
    Price           DECIMAL(10,2) NOT NULL,
    CHECK (Price >= 0),
    CONSTRAINT fk_menuitem_category FOREIGN KEY (CategoryID) REFERENCES MenuCategory(CategoryID)
);

CREATE TABLE Reservation (
    ReservationID       INT PRIMARY KEY AUTO_INCREMENT,
    CustomerID          INT NOT NULL,
    TableID             INT NOT NULL,
    ReservationDateTime DATETIME NOT NULL,
    NumberOfPeople      INT NOT NULL,
    Note                VARCHAR(255),
    CONSTRAINT fk_reservation_customer FOREIGN KEY (CustomerID) REFERENCES Customer(CustomerID),
    CONSTRAINT fk_reservation_table FOREIGN KEY (TableID) REFERENCES `Table`(TableID)
);

CREATE TABLE `Order` (
    OrderID         INT PRIMARY KEY AUTO_INCREMENT,
    TableID         INT NOT NULL,
    CustomerID      INT,
    OrderDateTime   DATETIME NOT NULL,
    Status          ENUM('Preparing', 'Served', 'Completed', 'Cancelled') NOT NULL DEFAULT 'Preparing',
    CONSTRAINT fk_order_table FOREIGN KEY (TableID) REFERENCES `Table`(TableID),
    CONSTRAINT fk_order_customer FOREIGN KEY (CustomerID) REFERENCES Customer(CustomerID)
);

CREATE TABLE OrderItem (
    OrderItemID     INT PRIMARY KEY AUTO_INCREMENT,
    OrderID         INT NOT NULL,
    MenuItemID      INT NOT NULL,
    Quantity        INT NOT NULL,
    UnitPrice       DECIMAL(10,2) NOT NULL,
    CONSTRAINT fk_orderitem_order FOREIGN KEY (OrderID) REFERENCES `Order`(OrderID),
    CONSTRAINT fk_orderitem_menuitem FOREIGN KEY (MenuItemID) REFERENCES MenuItem(MenuItemID),
    CHECK (Quantity >= 1),
    CHECK (UnitPrice >= 0)
);

/* --- TRIGGERS --- */

DELIMITER $$

CREATE TRIGGER trg_orderitem_set_unitprice
BEFORE INSERT ON OrderItem
FOR EACH ROW
BEGIN
  IF NEW.UnitPrice IS NULL OR NEW.UnitPrice <= 0 THEN
    SET NEW.UnitPrice = (
      SELECT Price FROM MenuItem WHERE MenuItemID = NEW.MenuItemID LIMIT 1
    );
  END IF;
END$$

CREATE TRIGGER trg_reservation_capacity_check
BEFORE INSERT ON Reservation
FOR EACH ROW
BEGIN
  DECLARE cap INT;
  SELECT Capacity INTO cap FROM `Table` WHERE TableID = NEW.TableID;
  
  IF NEW.NumberOfPeople > cap THEN
    SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'NumberOfPeople exceeds table capacity.';
  END IF;
END$$

DELIMITER ;

/* --- DATA ENTRIES --- */

INSERT INTO MenuCategory (CategoryName) VALUES 
('Starters'), 
('Main Courses'), 
('Salads'),
('Soups'),
('Drinks'), 
('Alcoholic Beverages'),
('Desserts');

INSERT INTO Customer (FirstName, LastName, Phone, Email) VALUES
('Aleyna', 'Kiran', '05321000001', 'aleyna@mail.com'),
('Murat', 'Bey', '05321000002', 'murat@mail.com'),
('Asli', 'Mercan', '05321000003', 'asli@mail.com'),
('Can', 'Yilmaz', '05321000004', 'can@mail.com'),
('Zeynep', 'Demir', '05321000005', 'zeynep@mail.com'),
('Mehmet', 'Oz', '05321000006', 'mehmet@mail.com'),
('Elif', 'Kaya', '05321000007', 'elif@mail.com'),
('Burak', 'Celik', '05321000008', 'burak@mail.com'),
('Selin', 'Aras', '05321000009', 'selin@mail.com'),
('Deniz', 'Unlu', '05321000010', 'deniz@mail.com');

INSERT INTO MenuItem (ItemName, Description, Price, CategoryID) VALUES
('Bruschetta', 'Grilled bread with garlic and tomatoes', 120.00, 1),
('Calamari', 'Fried squid rings with tartar sauce', 180.00, 1),
('Mushroom Soup', 'Creamy wild mushroom soup', 90.00, 4),
('Caesar Salad', 'Romaine lettuce with croutons', 150.00, 3),
('Cheeseburger', 'Double cheese beef burger with fries', 275.50, 2),
('Ribeye Steak', '300g grilled steak with mashed potatoes', 650.00, 2),
('Pasta Pesto', 'Tagliatelle with basil pesto sauce', 175.00, 2),
('Grilled Salmon', 'Fresh salmon with asparagus', 420.00, 2),
('Coca Cola', '330ml Chilled', 50.00, 5),
('House Wine', 'Red Wine Glass', 250.00, 6),
('Cheesecake', 'New York style with blueberry topping', 200.00, 7),
('Tiramisu', 'Classic Italian dessert', 190.00, 7);

INSERT INTO `Table` (TableNumber, Capacity, Status) VALUES
(1, 2, 'Occupied'),
(2, 2, 'Reserved'),
(3, 4, 'Available'),
(4, 4, 'Occupied'),
(5, 4, 'Available'),
(6, 6, 'Reserved'),
(7, 6, 'Available'),
(8, 8, 'Available'),
(9, 2, 'Available'),
(10, 10, 'Available');

INSERT INTO Reservation (CustomerID, TableID, ReservationDateTime, NumberOfPeople, Note) VALUES
(1, 2, '2025-11-24 19:00:00', 2, 'Birthday Celebration'),
(2, 6, '2025-11-24 20:00:00', 5, 'Business Dinner'),
(3, 1, '2025-11-23 18:30:00', 2, NULL),
(4, 4, '2025-11-25 19:00:00', 4, 'Window seat requested'),
(5, 3, '2025-12-31 21:00:00', 4, 'New Year Eve'),
(6, 5, '2025-11-26 13:00:00', 3, 'Lunch meeting'),
(7, 8, '2025-11-27 20:00:00', 7, 'Family gathering'),
(8, 2, '2025-11-28 19:30:00', 2, 'Anniversary'),
(9, 10, '2025-12-01 19:00:00', 10, 'Company event'),
(10, 9, '2025-11-24 21:00:00', 2, NULL);

INSERT INTO `Order` (TableID, CustomerID, OrderDateTime, Status) VALUES
(1, 1, '2025-11-24 19:15:00', 'Served'),
(4, 4, NOW(), 'Preparing'),
(6, 2, '2025-11-24 20:15:00', 'Preparing'),
(3, 3, '2025-11-23 19:00:00', 'Completed'),
(5, 5, '2025-11-22 13:30:00', 'Completed'),
(2, 6, '2025-11-21 20:00:00', 'Completed'),
(7, 7, '2025-11-20 19:45:00', 'Completed'),
(8, 8, '2025-11-19 18:30:00', 'Cancelled'),
(9, 9, '2025-11-18 21:00:00', 'Completed'),
(10, 10, '2025-11-17 12:00:00', 'Completed');

INSERT INTO OrderItem (OrderID, MenuItemID, Quantity, UnitPrice) VALUES
(1, 1, 1, NULL),
(1, 5, 2, NULL),
(1, 9, 2, 50.00),
(2, 6, 2, NULL),
(2, 10, 1, NULL),
(3, 8, 3, NULL),
(3, 3, 3, NULL),
(4, 7, 2, NULL),
(4, 11, 2, NULL),
(5, 5, 1, NULL),
(6, 2, 1, NULL),
(7, 6, 4, NULL),
(7, 10, 2, NULL),
(9, 12, 1, NULL),
(9, 5, 1, NULL);

/* --- PROCEDURES & FUNCTIONS --- */

DELIMITER $$

CREATE PROCEDURE sp_create_reservation(
  IN p_customer_id INT,
  IN p_table_id INT,
  IN p_datetime DATETIME,
  IN p_people INT,
  IN p_note VARCHAR(255)
)
BEGIN
  IF EXISTS (
    SELECT 1 FROM Reservation
    WHERE TableID = p_table_id
      AND ReservationDateTime = p_datetime
  ) THEN
    SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'Table is already reserved for this time slot.';
  END IF;

  INSERT INTO Reservation (CustomerID, TableID, ReservationDateTime, NumberOfPeople, Note)
  VALUES (p_customer_id, p_table_id, p_datetime, p_people, p_note);

  UPDATE `Table` SET Status = 'Reserved' WHERE TableID = p_table_id;
END$$

CREATE PROCEDURE sp_top_customers(IN p_min_total_spent DECIMAL(10,2))
BEGIN
  SELECT
    c.CustomerID,
    CONCAT(c.FirstName, ' ', c.LastName) AS CustomerName,
    COUNT(DISTINCT o.OrderID) AS TotalOrders,
    SUM(oi.Quantity * oi.UnitPrice) AS TotalSpent
  FROM Customer c
  JOIN `Order` o    ON o.CustomerID = c.CustomerID
  JOIN OrderItem oi ON oi.OrderID = o.OrderID
  GROUP BY c.CustomerID, CustomerName
  HAVING TotalSpent >= p_min_total_spent
  ORDER BY TotalSpent DESC;
END$$

CREATE FUNCTION fn_order_total(p_order_id INT)
RETURNS DECIMAL(10,2)
DETERMINISTIC
READS SQL DATA
BEGIN
  DECLARE total DECIMAL(10,2);
  SELECT IFNULL(SUM(Quantity * UnitPrice), 0.00) INTO total
  FROM OrderItem WHERE OrderID = p_order_id;
  RETURN total;
END$$

CREATE FUNCTION fn_customer_reservation_count(p_customer_id INT)
RETURNS INT
DETERMINISTIC
READS SQL DATA
BEGIN
  DECLARE cnt INT;
  SELECT COUNT(*) INTO cnt
  FROM Reservation WHERE CustomerID = p_customer_id;
  RETURN cnt;
END$$

DELIMITER ;

/* --- VIEWS --- */

CREATE OR REPLACE VIEW v_order_details AS
SELECT
  o.OrderID,
  o.OrderDateTime,
  o.Status AS OrderStatus,
  t.TableNumber,
  c.CustomerID,
  CONCAT(c.FirstName, ' ', c.LastName) AS CustomerName,
  mc.CategoryName,
  m.ItemName,
  oi.Quantity,
  oi.UnitPrice,
  (oi.Quantity * oi.UnitPrice) AS LineTotal
FROM OrderItem oi
JOIN `Order` o       ON o.OrderID = oi.OrderID
JOIN MenuItem m      ON m.MenuItemID = oi.MenuItemID
JOIN MenuCategory mc ON m.CategoryID = mc.CategoryID
JOIN `Table` t       ON t.TableID = o.TableID
LEFT JOIN Customer c ON c.CustomerID = o.CustomerID;

CREATE OR REPLACE VIEW v_table_sales_summary AS
SELECT
  t.TableID,
  t.TableNumber,
  COUNT(DISTINCT o.OrderID) AS TotalOrders,
  SUM(oi.Quantity * oi.UnitPrice) AS TotalRevenue
FROM `Table` t
LEFT JOIN `Order` o    ON o.TableID = t.TableID
LEFT JOIN OrderItem oi ON oi.OrderID = o.OrderID
GROUP BY t.TableID, t.TableNumber
HAVING COUNT(DISTINCT o.OrderID) >= 1;
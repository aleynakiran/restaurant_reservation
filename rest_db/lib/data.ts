// Database mock data - matches restaurant_database.sql

export const menuCategories = [
  { categoryID: 1, categoryName: 'Starters' },
  { categoryID: 2, categoryName: 'Main Courses' },
  { categoryID: 3, categoryName: 'Salads' },
  { categoryID: 4, categoryName: 'Soups' },
  { categoryID: 5, categoryName: 'Drinks' },
  { categoryID: 6, categoryName: 'Alcoholic Beverages' },
  { categoryID: 7, categoryName: 'Desserts' },
]

export const customers = [
  { customerID: 1, firstName: 'Aleyna', lastName: 'Kiran', phone: '05321000001', email: 'aleyna@mail.com' },
  { customerID: 2, firstName: 'Murat', lastName: 'Bey', phone: '05321000002', email: 'murat@mail.com' },
  { customerID: 3, firstName: 'Asli', lastName: 'Mercan', phone: '05321000003', email: 'asli@mail.com' },
  { customerID: 4, firstName: 'Can', lastName: 'Yilmaz', phone: '05321000004', email: 'can@mail.com' },
  { customerID: 5, firstName: 'Zeynep', lastName: 'Demir', phone: '05321000005', email: 'zeynep@mail.com' },
  { customerID: 6, firstName: 'Mehmet', lastName: 'Oz', phone: '05321000006', email: 'mehmet@mail.com' },
  { customerID: 7, firstName: 'Elif', lastName: 'Kaya', phone: '05321000007', email: 'elif@mail.com' },
  { customerID: 8, firstName: 'Burak', lastName: 'Celik', phone: '05321000008', email: 'burak@mail.com' },
  { customerID: 9, firstName: 'Selin', lastName: 'Aras', phone: '05321000009', email: 'selin@mail.com' },
  { customerID: 10, firstName: 'Deniz', lastName: 'Unlu', phone: '05321000010', email: 'deniz@mail.com' },
]

export const tables = [
  { tableID: 1, tableNumber: 1, capacity: 2, status: 'Occupied' },
  { tableID: 2, tableNumber: 2, capacity: 2, status: 'Reserved' },
  { tableID: 3, tableNumber: 3, capacity: 4, status: 'Available' },
  { tableID: 4, tableNumber: 4, capacity: 4, status: 'Occupied' },
  { tableID: 5, tableNumber: 5, capacity: 4, status: 'Available' },
  { tableID: 6, tableNumber: 6, capacity: 6, status: 'Reserved' },
  { tableID: 7, tableNumber: 7, capacity: 6, status: 'Available' },
  { tableID: 8, tableNumber: 8, capacity: 8, status: 'Available' },
  { tableID: 9, tableNumber: 9, capacity: 2, status: 'Available' },
  { tableID: 10, tableNumber: 10, capacity: 10, status: 'Available' },
]

export const menuItems = [
  { menuItemID: 1, categoryID: 1, itemName: 'Bruschetta', description: 'Grilled bread with garlic and tomatoes', price: 120.00 },
  { menuItemID: 2, categoryID: 1, itemName: 'Calamari', description: 'Fried squid rings with tartar sauce', price: 180.00 },
  { menuItemID: 3, categoryID: 4, itemName: 'Mushroom Soup', description: 'Creamy wild mushroom soup', price: 90.00 },
  { menuItemID: 4, categoryID: 3, itemName: 'Caesar Salad', description: 'Romaine lettuce with croutons', price: 150.00 },
  { menuItemID: 5, categoryID: 2, itemName: 'Cheeseburger', description: 'Double cheese beef burger with fries', price: 275.50 },
  { menuItemID: 6, categoryID: 2, itemName: 'Ribeye Steak', description: '300g grilled steak with mashed potatoes', price: 650.00 },
  { menuItemID: 7, categoryID: 2, itemName: 'Pasta Pesto', description: 'Tagliatelle with basil pesto sauce', price: 175.00 },
  { menuItemID: 8, categoryID: 2, itemName: 'Grilled Salmon', description: 'Fresh salmon with asparagus', price: 420.00 },
  { menuItemID: 9, categoryID: 5, itemName: 'Coca Cola', description: '330ml Chilled', price: 50.00 },
  { menuItemID: 10, categoryID: 6, itemName: 'House Wine', description: 'Red Wine Glass', price: 250.00 },
  { menuItemID: 11, categoryID: 7, itemName: 'Cheesecake', description: 'New York style with blueberry topping', price: 200.00 },
  { menuItemID: 12, categoryID: 7, itemName: 'Tiramisu', description: 'Classic Italian dessert', price: 190.00 },
]

export const reservations = [
  { reservationID: 1, customerID: 1, tableID: 2, reservationDateTime: '2025-11-24 19:00:00', numberOfPeople: 2, note: 'Birthday Celebration' },
  { reservationID: 2, customerID: 2, tableID: 6, reservationDateTime: '2025-11-24 20:00:00', numberOfPeople: 5, note: 'Business Dinner' },
  { reservationID: 3, customerID: 3, tableID: 1, reservationDateTime: '2025-11-23 18:30:00', numberOfPeople: 2, note: null },
  { reservationID: 4, customerID: 4, tableID: 4, reservationDateTime: '2025-11-25 19:00:00', numberOfPeople: 4, note: 'Window seat requested' },
  { reservationID: 5, customerID: 5, tableID: 3, reservationDateTime: '2025-12-31 21:00:00', numberOfPeople: 4, note: 'New Year Eve' },
  { reservationID: 6, customerID: 6, tableID: 5, reservationDateTime: '2025-11-26 13:00:00', numberOfPeople: 3, note: 'Lunch meeting' },
  { reservationID: 7, customerID: 7, tableID: 8, reservationDateTime: '2025-11-27 20:00:00', numberOfPeople: 7, note: 'Family gathering' },
  { reservationID: 8, customerID: 8, tableID: 2, reservationDateTime: '2025-11-28 19:30:00', numberOfPeople: 2, note: 'Anniversary' },
  { reservationID: 9, customerID: 9, tableID: 10, reservationDateTime: '2025-12-01 19:00:00', numberOfPeople: 10, note: 'Company event' },
  { reservationID: 10, customerID: 10, tableID: 9, reservationDateTime: '2025-11-24 21:00:00', numberOfPeople: 2, note: null },
]

export const orders = [
  { orderID: 1, tableID: 1, customerID: 1, orderDateTime: '2025-11-24 19:15:00', status: 'Served' },
  { orderID: 2, tableID: 4, customerID: 4, orderDateTime: new Date().toISOString().slice(0, 19).replace('T', ' '), status: 'Preparing' },
  { orderID: 3, tableID: 6, customerID: 2, orderDateTime: '2025-11-24 20:15:00', status: 'Preparing' },
  { orderID: 4, tableID: 3, customerID: 3, orderDateTime: '2025-11-23 19:00:00', status: 'Completed' },
  { orderID: 5, tableID: 5, customerID: 5, orderDateTime: '2025-11-22 13:30:00', status: 'Completed' },
  { orderID: 6, tableID: 2, customerID: 6, orderDateTime: '2025-11-21 20:00:00', status: 'Completed' },
  { orderID: 7, tableID: 7, customerID: 7, orderDateTime: '2025-11-20 19:45:00', status: 'Completed' },
  { orderID: 8, tableID: 8, customerID: 8, orderDateTime: '2025-11-19 18:30:00', status: 'Cancelled' },
  { orderID: 9, tableID: 9, customerID: 9, orderDateTime: '2025-11-18 21:00:00', status: 'Completed' },
  { orderID: 10, tableID: 10, customerID: 10, orderDateTime: '2025-11-17 12:00:00', status: 'Completed' },
]

export const orderItems = [
  { orderItemID: 1, orderID: 1, menuItemID: 1, quantity: 1, unitPrice: 120.00 },
  { orderItemID: 2, orderID: 1, menuItemID: 5, quantity: 2, unitPrice: 275.50 },
  { orderItemID: 3, orderID: 1, menuItemID: 9, quantity: 2, unitPrice: 50.00 },
  { orderItemID: 4, orderID: 2, menuItemID: 6, quantity: 2, unitPrice: 650.00 },
  { orderItemID: 5, orderID: 2, menuItemID: 10, quantity: 1, unitPrice: 250.00 },
  { orderItemID: 6, orderID: 3, menuItemID: 8, quantity: 3, unitPrice: 420.00 },
  { orderItemID: 7, orderID: 3, menuItemID: 3, quantity: 3, unitPrice: 90.00 },
  { orderItemID: 8, orderID: 4, menuItemID: 7, quantity: 2, unitPrice: 175.00 },
  { orderItemID: 9, orderID: 4, menuItemID: 11, quantity: 2, unitPrice: 200.00 },
  { orderItemID: 10, orderID: 5, menuItemID: 5, quantity: 1, unitPrice: 275.50 },
  { orderItemID: 11, orderID: 6, menuItemID: 2, quantity: 1, unitPrice: 180.00 },
  { orderItemID: 12, orderID: 7, menuItemID: 6, quantity: 4, unitPrice: 650.00 },
  { orderItemID: 13, orderID: 7, menuItemID: 10, quantity: 2, unitPrice: 250.00 },
  { orderItemID: 14, orderID: 9, menuItemID: 12, quantity: 1, unitPrice: 190.00 },
  { orderItemID: 15, orderID: 9, menuItemID: 5, quantity: 1, unitPrice: 275.50 },
]

// Helper functions to get related data
export function getCategoryName(categoryID: number): string {
  return menuCategories.find(c => c.categoryID === categoryID)?.categoryName || 'Unknown'
}

export function getCustomerName(customerID: number): string {
  const customer = customers.find(c => c.customerID === customerID)
  return customer ? `${customer.firstName} ${customer.lastName}` : 'Unknown'
}

export function getMenuItemName(menuItemID: number): string {
  return menuItems.find(m => m.menuItemID === menuItemID)?.itemName || 'Unknown'
}

export function getTableNumber(tableID: number): number {
  return tables.find(t => t.tableID === tableID)?.tableNumber || 0
}


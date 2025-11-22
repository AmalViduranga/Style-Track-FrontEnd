StyleTrack Clothing Inventory & Sales System (Front End)
A web-based front-end application for managing clothing inventory, sales transactions, supplier records, and business reports for small to medium retail stores. This project includes only HTML, CSS, and JavaScript and does not require any backend setup.

Features
Role-based login: Admin and Employee roles

Dashboard/Home: Overview, low-stock alerts, navigation

Inventory management: Add, update, delete clothing items; category/size/color/price/quantity tracking

Supplier management: CRUD for supplier details and contacts

Sales management: Record sales, update stock, view sales history

Reports: Business summary and recent transactions

Low-stock alerts: Visual notifications for items needing restock

Project Structure
text
styetrack/
  index.html        (login)
  dashboard.html    (home page)
  inventory.html
  suppliers.html
  sales.html
  reports.html
  css/
    style.css
  js/
    common.js
    auth.js
    inventory.js
    suppliers.js
    sales.js
    reports.js
Getting Started
Clone or download this repository to your computer.

Open index.html in your web browser (no server required).

Use the login page to enter the site. Your role selection changes permissions in the app.

Navigate using the menu bar. Try adding inventory items, suppliers, or recording sales.

Live Demo
After uploading to GitHub, you can host with GitHub Pages:

Go to your repository settings

Under “Pages”, set source branch to main and folder to /root

Visit the link provided for a live demo

Screenshots
(Add screenshots of each page to visually demonstrate your system, if available.)

Technologies Used
HTML5

CSS3

JavaScript (ECMAScript 6+)

LocalStorage (for mock data only)

Notes
This is a front-end prototype only. There is no backend/database or authentication security.

Inventory, sales, and supplier data are only saved in the browser localStorage.

The backend and database integration (PHP/MySQL) is described in the project proposal, but not included here.

License
This project is for educational use. See your institution’s requirements or add licensing information as needed.

Author
Developed by L.D.L.Gaweshika for HND Information Technology, HARDY ATI, 2025.

You can edit, enhance, and add more sections depending on your documentation needs or preferences.

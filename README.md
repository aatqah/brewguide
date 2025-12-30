# BrewGuide - Coffee Shop Ordering Application

A comprehensive Laravel-based coffee shop ordering system with role-based access control for customers, shop owners, and administrators.

## Features

### Customer Features
- **Browse & Search Coffee Shops**: Search and filter coffee shops by pricing, bean types, and brewing methods
- **Shopping Cart**: Add menu items to cart with quantity, bean type, and brewing method selection
- **Order Management**: Place orders, view order history, and track order status
- **Payment Integration**: Multiple payment methods including Credit/Debit Card, FPX, and E-Wallet
- **Reviews**: Leave reviews with ratings, comments, and photos for completed orders
- **View Shop Reviews**: Browse reviews from other customers on shop detail pages

### Shop Owner Features
- **Dashboard**: Overview of orders, revenue, reviews, and ratings
- **Shop Management**: Create, edit, and manage coffee shop profiles
- **Menu Management**: Add, edit, and delete menu items with images
- **Order Management**: View and manage customer orders, update order status, and mark orders as complete
- **Reviews Management**: View all customer reviews with filtering and analytics
- **Promotions**: Create and manage promotions (requires admin approval)
- **Sales Reports**: Generate sales performance reports with date filters, revenue trends, popular items, and CSV export

### Admin Features
- **System Dashboard**: Monitor overall system statistics (users, shops, orders, revenue)
- **Shop Management**: View all shops with detailed information including menus, reviews, and orders
- **Review Management**: Remove inappropriate reviews
- **Promotion Approval**: Approve or reject promotions submitted by shop owners
- **User Management**: View, manage user roles, and toggle user account status

## Requirements

- PHP >= 8.1
- Composer
- Node.js & NPM
- XAMPP (for MySQL)
- Git

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd coffeeapp
```

### 2. Install PHP Dependencies

```bash
composer install
```

### 3. Install Node Dependencies

```bash
npm install
```

### 4. Environment Setup

Copy the `.env.example` file to `.env`:

```bash
cp .env.example .env
```

Generate application key:

```bash
php artisan key:generate
```

### 5. Configure Database (XAMPP)

1. Start XAMPP and ensure MySQL is running
2. Open phpMyAdmin (usually at `http://localhost/phpmyadmin`)
3. Create a new database named `coffeeapp` (or your preferred name)
4. Update your `.env` file with database credentials:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=coffeeapp
DB_USERNAME=root
DB_PASSWORD=
```

### 6. Run Migrations and Seeders

```bash
php artisan migrate
php artisan db:seed
```

This will:
- Create all necessary database tables
- Create default roles (customer, shop_owner, admin)
- Create an admin user:
  - Email: `admin@coffeeshop.com`
  - Password: `password`

### 7. Create Storage Link

```bash
php artisan storage:link
```

This creates a symbolic link for storing uploaded images.

### 8. Build Frontend Assets

```bash
npm run build
```

For development with hot reload:

```bash
npm run dev
```

## Running the Application

### 1. Start XAMPP

- Open XAMPP Control Panel
- Start Apache and MySQL services

### 2. Start Laravel Development Server

```bash
php artisan serve
```

The application will be available at `http://localhost:8000`

### 3. Access the Application

- **Home Page**: `http://localhost:8000`
- **Login**: `http://localhost:8000/login`
- **Register**: `http://localhost:8000/register`

## Default Accounts

After running the seeder, you can use these accounts:

### Admin Account
- Email: `admin@coffeeshop.com`
- Password: `password`
- Role: Admin

### Create Additional Accounts

You can register new accounts:
- **Customer Registration**: `http://localhost:8000/register`
- **Shop Owner Registration**: `http://localhost:8000/register-shop-owner`

## Project Structure

```
coffeeapp/
├── app/
│   ├── Http/
│   │   ├── Controllers/
│   │   │   ├── Admin/          # Admin controllers
│   │   │   ├── Customer/       # Customer controllers
│   │   │   └── ShopOwner/      # Shop owner controllers
│   │   └── Requests/           # Form request validation
│   └── Models/                 # Eloquent models
├── database/
│   ├── migrations/             # Database migrations
│   └── seeders/                # Database seeders
├── resources/
│   ├── views/                  # Blade templates
│   │   ├── admin/              # Admin views
│   │   ├── customer/          # Customer views
│   │   └── shop-owner/         # Shop owner views
│   ├── css/                    # Stylesheets
│   └── js/                     # JavaScript files
├── routes/
│   └── web.php                 # Web routes
└── storage/                    # Storage for uploaded files
```

## Key Technologies

- **Backend**: Laravel 11
- **Frontend**: Blade Templates, Tailwind CSS, Alpine.js
- **Database**: MySQL (via XAMPP)
- **Authentication**: Laravel Breeze
- **Authorization**: Spatie Laravel Permission
- **File Storage**: Laravel Storage

## Common Commands

### Clear Cache

```bash
php artisan cache:clear
php artisan config:clear
php artisan route:clear
php artisan view:clear
```

### Run Tests

```bash
php artisan test
```

### Create New Migration

```bash
php artisan make:migration create_table_name
```

### Create New Controller

```bash
php artisan make:controller ControllerName
```

## Troubleshooting

### Database Connection Issues

- Ensure XAMPP MySQL is running
- Check database credentials in `.env`
- Verify database exists in phpMyAdmin

### Storage Link Issues

If images are not displaying:

```bash
php artisan storage:link
```

### Permission Issues

On Linux/Mac, you may need to set permissions:

```bash
chmod -R 775 storage bootstrap/cache
```

## License

This project is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).

## Support

For issues and questions, please open an issue in the repository.



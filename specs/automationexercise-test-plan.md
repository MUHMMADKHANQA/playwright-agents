# AutomationExercise E-Commerce Website - Test Plan

## Application Overview

AutomationExercise is a full-fledged e-commerce practice website designed for automation engineers. It provides comprehensive e-commerce functionality including user authentication, product browsing, shopping cart management, and checkout processes.

## Test Scenarios

### 1. Home Page Functionality

**Seed:** `tests/seed.spec.ts`

#### 1.1 Home Page Load

**Steps:**
1. Navigate to https://automationexercise.com
2. Verify page loads successfully

**Expected Results:**
- Header with navigation links is visible
- Signup/Login link is visible
- Products link is visible
- Cart link is visible
- Home page content is displayed

#### 1.2 Navigation Links

**Steps:**
1. Click on "Products" link
2. Click on "Cart" link
3. Click on "Contact Us" link

**Expected Results:**
- Each navigation link works correctly
- Appropriate pages load

#### 1.3 Newsletter Subscription

**Steps:**
1. Scroll to subscription section
2. Enter email address
3. Click subscribe button

**Expected Results:**
- Success message appears
- Email is subscribed

### 2. User Registration and Login

#### 2.1 Display Login/Signup Forms

**Steps:**
1. Click on "Signup/Login" link
2. Verify forms are displayed

**Expected Results:**
- Login form is visible
- Signup form is visible
- Both forms have required fields

#### 2.2 User Registration

**Steps:**
1. Enter name and email in signup form
2. Click "Signup" button
3. Fill account information (title, password, date of birth)
4. Fill address information
5. Click "Create Account"

**Expected Results:**
- Account created successfully
- Success message displayed
- User is logged in
- "Logged in as [username]" is visible

#### 2.3 User Login

**Steps:**
1. Enter valid email and password
2. Click "Login" button

**Expected Results:**
- User is logged in successfully
- "Logged in as [username]" is visible
- Navigation shows logout option

#### 2.4 Invalid Login

**Steps:**
1. Enter invalid email and password
2. Click "Login" button

**Expected Results:**
- Error message is displayed
- User remains on login page

#### 2.5 User Logout

**Steps:**
1. While logged in, click "Logout" link

**Expected Results:**
- User is logged out
- "Logged in as" message disappears
- Signup/Login link is visible again

### 3. Products Page

#### 3.1 Display All Products

**Steps:**
1. Navigate to Products page
2. Verify products are displayed

**Expected Results:**
- Products heading is visible
- Multiple products are displayed
- Each product shows image, name, and price

#### 3.2 Search Products

**Steps:**
1. Enter search term in search box
2. Click search button

**Expected Results:**
- Search results are displayed
- Results match search criteria
- Products are filtered correctly

#### 3.3 View Product Details

**Steps:**
1. Click "View Product" on any product

**Expected Results:**
- Product detail page loads
- Product name is displayed
- Product price is displayed
- Product category is displayed
- Add to cart button is visible

#### 3.4 Add Product to Cart

**Steps:**
1. Hover over a product
2. Click "Add to cart" button
3. Click "View Cart" or "Continue Shopping"

**Expected Results:**
- Product is added to cart
- Modal appears with confirmation
- Cart count updates (if visible)

#### 3.5 Filter by Category

**Steps:**
1. Click on a category (Women, Men, Kids)
2. Verify filtered products

**Expected Results:**
- Products are filtered by category
- Only relevant products are displayed

#### 3.6 Filter by Brand

**Steps:**
1. Click on a brand (Polo, H&M, Madame, etc.)
2. Verify filtered products

**Expected Results:**
- Products are filtered by brand
- Only products from selected brand are displayed

### 4. Product Detail Page

#### 4.1 Display Product Information

**Steps:**
1. Navigate to a product detail page
2. Verify all information is displayed

**Expected Results:**
- Product name is visible
- Product price is visible
- Product category is visible
- Product availability is shown
- Product condition is shown
- Product brand is shown

#### 4.2 Add Product to Cart with Quantity

**Steps:**
1. Set quantity to desired number
2. Click "Add to cart" button

**Expected Results:**
- Product is added with correct quantity
- Cart reflects the quantity

#### 4.3 Write Product Review

**Steps:**
1. Scroll to review section
2. Enter name, email, and review text
3. Click "Submit" button

**Expected Results:**
- Review is submitted successfully
- Success message is displayed
- Review appears in reviews section

### 5. Shopping Cart

#### 5.1 View Cart

**Steps:**
1. Add products to cart
2. Navigate to cart page

**Expected Results:**
- Cart page loads
- All added products are displayed
- Product details (name, price, quantity) are shown
- Total price is calculated correctly

#### 5.2 Update Product Quantity

**Steps:**
1. Change quantity in cart
2. Verify updated quantity

**Expected Results:**
- Quantity is updated
- Total price recalculates
- Changes are saved

#### 5.3 Remove Product from Cart

**Steps:**
1. Click delete button for a product
2. Verify product is removed

**Expected Results:**
- Product is removed from cart
- Cart updates accordingly
- If cart is empty, empty message is shown

#### 5.4 Proceed to Checkout

**Steps:**
1. Click "Proceed to Checkout" button

**Expected Results:**
- Checkout page loads
- Or redirects to login if not authenticated
- Order details are displayed

### 6. Additional Features

#### 6.1 Contact Us Form

**Steps:**
1. Navigate to Contact Us page
2. Fill contact form
3. Submit form

**Expected Results:**
- Form is submitted successfully
- Success message is displayed

#### 6.2 Test Cases Page

**Steps:**
1. Navigate to Test Cases page

**Expected Results:**
- Test cases are displayed
- Page loads correctly

## Notes for Test Generation

- Use the Page Object Model pattern with page classes from `tests/pages/`:
  - `HomePage` for home page interactions
  - `LoginPage` for login/signup forms
  - `SignupPage` for account creation
  - `ProductsPage` for product listing and search
  - `ProductDetailPage` for product details
  - `CartPage` for cart management
- Import from `tests/fixtures.ts` to get all page fixtures
- Reference `tests/seed.spec.ts` for setup patterns
- All tests should use the POM methods instead of direct locators
- Use unique email addresses for registration tests (e.g., `test${Date.now()}@example.com`)


Authentication and User Management
TC001: User Registration – Navigate to registration, fill valid data, and verify receipt of a "Congratulations" confirmation.

TC004: Reset Password (Success) – Enter a valid email, use the link provided, set a new password, and verify the success message.

TC005: Login with New Password – Navigate to login, enter the new credentials, and verify the dashboard and logout button are visible.

TC007: Update Profile Email – Edit the profile to change the email address and verify the "User updated" message.

TC008: Login Check (Old Email) – Attempt to login with the previous email and verify the "User not found" failure message.

TC009: Login Check (New Email) – Attempt to login with the updated email and verify a successful login.

Validation and Error Handling
TC002: Reset Password (Invalid Email) – Enter an unregistered email address and verify the "User not found" error message.

TC003: Reset Password (Empty Email) – Leave the email field blank and verify the "Email is required" validation error.

Core Functionality
TC006: Add Items – Enter item details (all fields and mandatory fields) and verify the items appear in the dashboard list.

Admin Operations
TC010: Admin Search – Login as an admin, search for a specific user email, and verify the user appears in the results table.
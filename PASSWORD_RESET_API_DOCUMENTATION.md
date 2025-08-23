# Password Reset API Documentation

## Overview
Complete Django REST Framework implementation for password reset functionality with secure token-based authentication.

## Features
- ✅ Secure UUID token generation with 1-hour expiration
- ✅ Beautiful HTML email templates
- ✅ Comprehensive error handling
- ✅ Django password validation
- ✅ Token cleanup after successful reset
- ✅ Security-focused design (doesn't reveal if email exists)

## API Endpoints

### 1. Request Password Reset

**Endpoint:** `POST /api/accounts/password-reset/request/`

**Description:** Request a password reset email for a registered user.

**Request Body:**
```json
{
    "email": "user@example.com"
}
```

**Success Response (200):**
```json
{
    "success": true,
    "message": "Password reset email sent to user@example.com. Please check your inbox.",
    "email": "user@example.com"
}
```

**Error Response (400):**
```json
{
    "success": false,
    "errors": {
        "email": ["Enter a valid email address."]
    }
}
```

**Server Error (500):**
```json
{
    "success": false,
    "error": "Failed to send password reset email. Please try again."
}
```

### 2. Confirm Password Reset

**Endpoint:** `POST /api/accounts/password-reset/confirm/`

**Description:** Reset password using the token received via email.

**Request Body:**
```json
{
    "token": "550e8400-e29b-41d4-a716-446655440000",
    "new_password": "newSecurePassword123!",
    "confirm_password": "newSecurePassword123!"
}
```

**Success Response (200):**
```json
{
    "success": true,
    "message": "Password has been reset successfully. You can now log in with your new password.",
    "user_email": "user@example.com"
}
```

**Error Response (400) - Invalid Token:**
```json
{
    "success": false,
    "error": "Invalid password reset token."
}
```

**Error Response (400) - Expired Token:**
```json
{
    "success": false,
    "error": "Password reset token has expired. Please request a new one."
}
```

**Error Response (400) - Validation Errors:**
```json
{
    "success": false,
    "errors": {
        "new_password": ["This password is too short. It must contain at least 8 characters."],
        "confirm_password": ["Passwords do not match."]
    }
}
```

## Frontend Integration Examples

### JavaScript/React Example

```javascript
// Request password reset
const requestPasswordReset = async (email) => {
    try {
        const response = await fetch('/api/accounts/password-reset/request/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': getCsrfToken(), // Get CSRF token
            },
            body: JSON.stringify({ email })
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert('Password reset email sent! Check your inbox.');
        } else {
            console.error('Error:', data.errors || data.error);
        }
    } catch (error) {
        console.error('Network error:', error);
    }
};

// Confirm password reset
const confirmPasswordReset = async (token, newPassword, confirmPassword) => {
    try {
        const response = await fetch('/api/accounts/password-reset/confirm/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': getCsrfToken(),
            },
            body: JSON.stringify({
                token,
                new_password: newPassword,
                confirm_password: confirmPassword
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert('Password reset successful! You can now log in.');
            // Redirect to login page
            window.location.href = '/login';
        } else {
            console.error('Error:', data.errors || data.error);
        }
    } catch (error) {
        console.error('Network error:', error);
    }
};
```

### Flutter/Dart Example

```dart
import 'dart:convert';
import 'package:http/http.dart' as http;

class PasswordResetService {
  static const String baseUrl = 'http://your-domain.com/api/accounts';
  
  // Request password reset
  static Future<Map<String, dynamic>> requestPasswordReset(String email) async {
    final response = await http.post(
      Uri.parse('$baseUrl/password-reset/request/'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({'email': email}),
    );
    
    return jsonDecode(response.body);
  }
  
  // Confirm password reset
  static Future<Map<String, dynamic>> confirmPasswordReset({
    required String token,
    required String newPassword,
    required String confirmPassword,
  }) async {
    final response = await http.post(
      Uri.parse('$baseUrl/password-reset/confirm/'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({
        'token': token,
        'new_password': newPassword,
        'confirm_password': confirmPassword,
      }),
    );
    
    return jsonDecode(response.body);
  }
}
```

## Testing with cURL

### Request Password Reset
```bash
curl -X POST http://127.0.0.1:8000/api/accounts/password-reset/request/ \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com"}'
```

### Confirm Password Reset
```bash
curl -X POST http://127.0.0.1:8000/api/accounts/password-reset/confirm/ \
  -H "Content-Type: application/json" \
  -d '{
    "token": "550e8400-e29b-41d4-a716-446655440000",
    "new_password": "newPassword123!",
    "confirm_password": "newPassword123!"
  }'
```

## Email Configuration

### Development (Console Backend)
Emails are printed to the console for testing:
```python
EMAIL_BACKEND = 'django.core.mail.backends.console.EmailBackend'
```

### Production (SMTP)
Update `settings.py` for production:
```python
EMAIL_BACKEND = 'django.core.mail.backends.smtp.EmailBackend'
EMAIL_HOST = 'smtp.gmail.com'
EMAIL_PORT = 587
EMAIL_USE_TLS = True
EMAIL_HOST_USER = 'your-email@gmail.com'
EMAIL_HOST_PASSWORD = 'your-app-password'
DEFAULT_FROM_EMAIL = 'AgriBids <noreply@agribids.com>'
```

## Security Features

1. **Token Expiration**: Tokens expire after 1 hour
2. **One-time Use**: Tokens are cleared after successful password reset
3. **UUID Tokens**: Cryptographically secure random tokens
4. **Email Privacy**: Doesn't reveal if email exists in the system
5. **Password Validation**: Uses Django's built-in password validators
6. **CSRF Protection**: Includes CSRF token validation

## Database Schema

The `CustomUser` model includes these fields for password reset:
```python
password_reset_token = models.UUIDField(null=True, blank=True, editable=False)
password_reset_sent_at = models.DateTimeField(null=True, blank=True)
```

## Dependencies

No additional packages required beyond standard Django/DRF:
- Django
- Django REST Framework
- Built-in email backends

## Error Handling

The API provides comprehensive error handling for:
- Invalid email addresses
- Non-existent users
- Expired tokens
- Invalid tokens
- Password validation failures
- Server errors
- Network issues

## Integration Notes

1. **Frontend URL**: Update the reset URL in `send_password_reset_email()` to match your frontend routing
2. **CSRF Tokens**: Include CSRF tokens for web-based frontends
3. **CORS**: Configure CORS settings if frontend is on different domain
4. **Rate Limiting**: Consider adding rate limiting for production use
5. **Logging**: Add logging for security monitoring

## Complete Flow

1. User enters email on forgot password page
2. Frontend calls `/api/accounts/password-reset/request/`
3. System generates token and sends email
4. User clicks link in email (goes to frontend reset page)
5. Frontend extracts token from URL
6. User enters new password
7. Frontend calls `/api/accounts/password-reset/confirm/`
8. Password is updated and token is cleared
9. User can log in with new password

This implementation is production-ready and follows Django/DRF best practices for security and usability.

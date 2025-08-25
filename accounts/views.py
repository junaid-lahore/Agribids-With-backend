
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import IsAuthenticated
from .serializers import LoginSerializer, PasswordResetRequestSerializer, PasswordResetConfirmSerializer
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth import get_user_model
from django.contrib.auth.hashers import make_password
from django.shortcuts import render, redirect
from django.core.files.storage import default_storage
from django.core.files.base import ContentFile
from django.core.mail import send_mail
from django.template.loader import render_to_string
from django.utils.html import strip_tags
from django.conf import settings
from django.urls import reverse
from django.utils import timezone
import os
import uuid

User = get_user_model()

def send_verification_email(user, request):
    """Send email verification email to user"""
    try:
        # Generate verification URL
        verification_url = request.build_absolute_uri(
            reverse('verify_email', kwargs={'token': user.email_verification_token})
        )
        
        # Email subject and message
        subject = 'Verify Your AgriBids Account'
        html_message = f"""
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: linear-gradient(135deg, #28a745, #198754); padding: 20px; text-align: center;">
                <h1 style="color: white; margin: 0;">🌱 AgriBids</h1>
            </div>
            <div style="padding: 30px; background: #f8f9fa;">
                <h2 style="color: #333;">Welcome to AgriBids, {user.name}!</h2>
                <p style="color: #666; font-size: 16px;">
                    Thank you for joining our agricultural marketplace. To complete your registration and start using AgriBids, please verify your email address.
                </p>
                <div style="text-align: center; margin: 30px 0;">
                    <a href="{verification_url}" 
                       style="background: #28a745; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
                        Verify Email Address
                    </a>
                </div>
                <p style="color: #666; font-size: 14px;">
                    If the button doesn't work, copy and paste this link into your browser:<br>
                    <a href="{verification_url}" style="color: #28a745;">{verification_url}</a>
                </p>
                <p style="color: #999; font-size: 12px; margin-top: 30px;">
                    This verification link will expire in 24 hours. If you didn't create an account with AgriBids, please ignore this email.
                </p>
            </div>
        </div>
        """
        
        plain_message = f"""
        Welcome to AgriBids, {user.name}!
        
        Thank you for joining our agricultural marketplace. To complete your registration, please verify your email address by clicking the link below:
        
        {verification_url}
        
        This verification link will expire in 24 hours.
        
        If you didn't create an account with AgriBids, please ignore this email.
        """
        
        send_mail(
            subject,
            plain_message,
            settings.DEFAULT_FROM_EMAIL,
            [user.email],
            html_message=html_message,
            fail_silently=False,
        )
        
        # Update verification sent timestamp
        user.email_verification_sent_at = timezone.now()
        user.save()
        
        return True
    except Exception as e:
        print(f"Error sending verification email: {str(e)}")
        return False

def send_password_reset_email(user, request):
    """Send password reset email to user"""
    try:
        # Generate password reset URL
        reset_url = f"{request.build_absolute_uri('/').rstrip('/')}/#/reset-password?token={user.password_reset_token}"
        
        # Email subject and message
        subject = 'Reset Your AgriBids Password'
        html_message = f"""
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: linear-gradient(135deg, #dc3545, #c82333); padding: 20px; text-align: center;">
                <h1 style="color: white; margin: 0;">🔐 AgriBids</h1>
            </div>
            <div style="padding: 30px; background: #f8f9fa;">
                <h2 style="color: #333;">Password Reset Request</h2>
                <p style="color: #666; font-size: 16px;">
                    Hello {user.name}, we received a request to reset your password for your AgriBids account.
                </p>
                <p style="color: #666; font-size: 16px;">
                    If you made this request, click the button below to reset your password:
                </p>
                <div style="text-align: center; margin: 30px 0;">
                    <a href="{reset_url}" 
                       style="background: #dc3545; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; font-weight: bold; display: inline-block;">
                        Reset Password
                    </a>
                </div>
                <p style="color: #666; font-size: 14px;">
                    If the button doesn't work, copy and paste this link into your browser:<br>
                    <a href="{reset_url}" style="color: #dc3545;">{reset_url}</a>
                </p>
                <p style="color: #999; font-size: 12px; margin-top: 30px;">
                    This password reset link will expire in 1 hour. If you didn't request a password reset, please ignore this email and your password will remain unchanged.
                </p>
                <p style="color: #999; font-size: 12px;">
                    For security reasons, this link can only be used once.
                </p>
            </div>
        </div>
        """
        
        plain_message = f"""
        Password Reset Request - AgriBids
        
        Hello {user.name},
        
        We received a request to reset your password for your AgriBids account.
        
        If you made this request, click the link below to reset your password:
        {reset_url}
        
        This password reset link will expire in 1 hour.
        
        If you didn't request a password reset, please ignore this email and your password will remain unchanged.
        
        For security reasons, this link can only be used once.
        """
        
        send_mail(
            subject,
            plain_message,
            settings.DEFAULT_FROM_EMAIL,
            [user.email],
            html_message=html_message,
            fail_silently=False,
        )
        
        return True
    except Exception as e:
        print(f"Error sending password reset email: {str(e)}")
        return False

class SignupView(APIView):
    def post(self, request):
        data = request.data
        required_fields = ['name', 'email', 'password']
        for field in required_fields:
            if field not in data:
                return Response({'error': f'{field} is required'}, status=400)

        try:
            user = User.objects.create_user(
                email=data['email'],
                password=data['password'],
                name=data.get('name', ''),
            )
            return Response({'message': 'User created successfully'}, status=status.HTTP_201_CREATED)
        except Exception as e:
            return Response({'error': str(e)}, status=500)

               
class LoginView(APIView):
    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        if serializer.is_valid():
            email = serializer.validated_data['email']
            password = serializer.validated_data['password']

            user = authenticate(request, email=email, password=password)
            if user is not None:
                refresh = RefreshToken.for_user(user)
                return Response({
                    'refresh': str(refresh),
                    'access': str(refresh.access_token),
                }, status=status.HTTP_200_OK)
            else:
                return Response({'error': 'Invalid email or password'}, status=status.HTTP_401_UNAUTHORIZED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class ProtectedView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response({'message': f'Welcome {request.user.name}! You are authenticated ✅'}, status=200)

def home(request):
    return render(request, 'index.html')

def features(request):
    return render(request, 'features.html')

def login_page(request):
    if request.method == 'POST':
        try:
            email = request.POST.get('email')  # Updated to match template
            password = request.POST.get('password')
            
            # Enhanced validation
            if not email or not password:
                return render(request, 'login.html', {
                    'error': 'Email and password are required',
                    'form_data': request.POST
                })
            
            # Authenticate user
            user = authenticate(request, email=email, password=password)
            
            if user is not None:
                # Check if email is verified
                if not user.is_email_verified:
                    return render(request, 'login.html', {
                        'error': 'Please verify your email address before logging in. Check your inbox for verification email.',
                        'show_resend': True,
                        'user_email': user.email,
                        'form_data': request.POST
                    })
                
                from django.contrib.auth import login
                login(request, user)
                
                # Store user data in session for dashboard
                request.session['user_name'] = user.name
                request.session['login_success'] = True
                
                # Show success message and redirect
                return render(request, 'login.html', {
                    'success': f'Welcome back, {user.name}! Login successful.',
                    'redirect_to_dashboard': True
                })
            else:
                return render(request, 'login.html', {
                    'error': 'Invalid email or password. Please check your credentials.',
                    'form_data': request.POST
                })
                
        except Exception as e:
            return render(request, 'login.html', {
                'error': f'Login error: {str(e)}',
                'form_data': request.POST
            })
    
    return render(request, 'login.html')

def register_page(request):
    if request.method == 'POST':
        try:
            # Get form data
            name = request.POST.get('fullName')
            email = request.POST.get('email')
            password = request.POST.get('password')
            confirm_password = request.POST.get('confirmPassword')
            phone = request.POST.get('phoneNumber')  # Fixed field name
            user_type = request.POST.get('businessType', 'farmer')  # Fixed field name
            profile_picture = request.FILES.get('profilePicture')
            
            # Enhanced validation
            if not all([name, email, password, confirm_password]):
                return render(request, 'register.html', {
                    'error': 'Name, email, password, and confirm password are required',
                    'form_data': request.POST
                })
            
            if len(password) < 8:  # Updated to match form validation
                return render(request, 'register.html', {
                    'error': 'Password must be at least 8 characters long',
                    'form_data': request.POST
                })
            
            if password != confirm_password:
                return render(request, 'register.html', {
                    'error': 'Passwords do not match',
                    'form_data': request.POST
                })
            
            # Check if user already exists
            if User.objects.filter(email=email).exists():
                return render(request, 'register.html', {
                    'error': 'User with this email already exists',
                    'form_data': request.POST
                })
            
            # Handle profile picture upload
            profile_picture_path = None
            if profile_picture:
                # Validate file type and size
                allowed_types = ['image/jpeg', 'image/jpg', 'image/png']
                max_size = 5 * 1024 * 1024  # 5MB
                
                if profile_picture.content_type not in allowed_types:
                    return render(request, 'register.html', {
                        'error': 'Profile picture must be JPG or PNG format',
                        'form_data': request.POST
                    })
                
                if profile_picture.size > max_size:
                    return render(request, 'register.html', {
                        'error': 'Profile picture must be less than 5MB',
                        'form_data': request.POST
                    })
                
                # Save the file with better naming
                import os
                from django.utils import timezone
                
                # Create unique filename
                timestamp = timezone.now().strftime('%Y%m%d_%H%M%S')
                file_extension = os.path.splitext(profile_picture.name)[1]
                file_name = f'profile_pictures/{email}_{timestamp}{file_extension}'
                
                # Ensure directory exists
                os.makedirs(os.path.dirname(f'media/{file_name}'), exist_ok=True)
                
                profile_picture_path = default_storage.save(file_name, ContentFile(profile_picture.read()))
            
            # Create user
            user = User.objects.create_user(
                email=email,
                password=password,
                name=name
            )
            
            # Store additional user data (you might want to extend the User model)
            # For now, we'll use the session to store this info
            request.session['user_phone'] = phone
            request.session['user_type'] = user_type
            request.session['profile_picture'] = profile_picture_path
            
            # Send verification email
            if send_verification_email(user, request):
                return render(request, 'register.html', {
                    'success': f'Account created successfully! A verification email has been sent to {email}. Please check your inbox and verify your email before logging in.',
                    'email_sent': True,
                    'user_email': email
                })
            else:
                return render(request, 'register.html', {
                    'error': 'Account created but failed to send verification email. Please contact support.',
                    'form_data': request.POST
                })
            
        except Exception as e:
            return render(request, 'register.html', {
                'error': f'Error creating account: {str(e)}',
                'form_data': request.POST
            })
    
    return render(request, 'register.html')

def product_page(request):
    """View for individual product page"""
    return render(request, 'agribid-product.html')

def shop_page(request):
    """View for shop/products listing page"""
    return render(request, 'agribid-shop.html')

def checkout_page(request):
    """View for checkout page"""
    return render(request, 'agribid-checkout.html')

def cart_page(request):
    """View for shopping cart page"""
    return render(request, 'cart.html')

def farmer_dashboard(request):
    """View for farmer dashboard page"""
    # Check if user is logged in
    if not request.user.is_authenticated:
        return redirect('login_page')
    
    # Get user data from session
    user_name = request.session.get('user_name', request.user.name)
    user_type = request.session.get('user_type', 'farmer')
    
    context = {
        'user_name': user_name,
        'user_type': user_type,
    }
    return render(request, 'farmer-dashboard.html', context)

def test_buttons_page(request):
    return render(request, 'test-buttons.html')

def test_cart_debug_page(request):
    return render(request, 'test-cart-debug.html')

def test_homepage_debug_page(request):
    return render(request, 'test-homepage-debug.html')

def test_cart_functionality_page(request):
    """Test cart functionality page"""
    return render(request, 'test-cart-functionality.html')

def simple_cart_test_page(request):
    """Simple cart test page"""
    return render(request, 'simple-cart-test.html')

def verify_email(request, token):
    """Verify user email with token"""
    try:
        user = User.objects.get(email_verification_token=token)
        
        # Check if token is not expired (24 hours)
        if user.email_verification_sent_at:
            time_diff = timezone.now() - user.email_verification_sent_at
            if time_diff.total_seconds() > 86400:  # 24 hours
                return render(request, 'login.html', {
                    'error': 'Verification link has expired. Please request a new verification email.',
                    'show_resend': True,
                    'user_email': user.email
                })
        
        # Verify the user
        user.is_email_verified = True
        user.save()
        
        return render(request, 'login.html', {
            'success': f'Email verified successfully! Welcome to AgriBids, {user.name}. You can now log in to your account.',
            'email_verified': True
        })
        
    except User.DoesNotExist:
        return render(request, 'login.html', {
            'error': 'Invalid verification link. Please check your email or request a new verification email.'
        })
    except Exception as e:
        return render(request, 'login.html', {
            'error': f'Verification error: {str(e)}'
        })

def resend_verification(request):
    """Resend verification email"""
    if request.method == 'POST':
        email = request.POST.get('email')
        
        try:
            user = User.objects.get(email=email)
            
            if user.is_email_verified:
                return render(request, 'login.html', {
                    'error': 'Email is already verified. You can log in to your account.'
                })
            
            # Generate new token and send email
            user.generate_verification_token()
            
            if send_verification_email(user, request):
                return render(request, 'login.html', {
                    'success': f'Verification email sent successfully to {email}. Please check your inbox.',
                    'email_sent': True
                })
            else:
                return render(request, 'login.html', {
                    'error': 'Failed to send verification email. Please try again or contact support.'
                })
                
        except User.DoesNotExist:
            return render(request, 'login.html', {
                'error': 'No account found with this email address.'
            })
        except Exception as e:
            return render(request, 'login.html', {
                'error': f'Error sending verification email: {str(e)}'
            })
    
    return redirect('login_page')

# =============================================================================
# DRF API VIEWS FOR PASSWORD RESET
# =============================================================================

class PasswordResetRequestView(APIView):
    """
    API endpoint for requesting password reset.
    
    POST /api/accounts/password-reset/request/
    {
        "email": "user@example.com"
    }
    
    Response:
    - 200: Password reset email sent successfully
    - 400: Email not found or validation error
    - 500: Server error
    """
    
    def post(self, request):
        serializer = PasswordResetRequestSerializer(data=request.data)
        
        if serializer.is_valid():
            email = serializer.validated_data['email']
            
            try:
                user = User.objects.get(email=email)
                
                # Generate password reset token
                token = user.generate_password_reset_token()
                
                # Send password reset email
                if send_password_reset_email(user, request):
                    return Response({
                        'success': True,
                        'message': f'Password reset email sent to {email}. Please check your inbox.',
                        'email': email
                    }, status=status.HTTP_200_OK)
                else:
                    return Response({
                        'success': False,
                        'error': 'Failed to send password reset email. Please try again.'
                    }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
                    
            except User.DoesNotExist:
                # For security, don't reveal if email exists or not
                return Response({
                    'success': True,
                    'message': f'If an account with {email} exists, a password reset email has been sent.',
                    'email': email
                }, status=status.HTTP_200_OK)
            except Exception as e:
                return Response({
                    'success': False,
                    'error': f'Server error: {str(e)}'
                }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        
        return Response({
            'success': False,
            'errors': serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)

def order_details_page(request):
    """Render order details page"""
    return render(request, 'order-details.html')

class PasswordResetConfirmView(APIView):
    """
    API endpoint for confirming password reset with token.
    
    POST /api/accounts/password-reset/confirm/
    {
        "token": "uuid-token-here",
        "new_password": "newpassword123",
        "confirm_password": "newpassword123"
    }
    
    Response:
    - 200: Password reset successful
    - 400: Invalid token, expired token, or validation error
    - 500: Server error
    """
    
    def post(self, request):
        serializer = PasswordResetConfirmSerializer(data=request.data)
        
        if serializer.is_valid():
            token = serializer.validated_data['token']
            new_password = serializer.validated_data['new_password']
            
            try:
                user = User.objects.get(password_reset_token=token)
                
                # Double-check token validity
                if not user.is_password_reset_token_valid():
                    return Response({
                        'success': False,
                        'error': 'Password reset token has expired. Please request a new one.'
                    }, status=status.HTTP_400_BAD_REQUEST)
                
                # Update password
                user.set_password(new_password)
                
                # Clear password reset token
                user.clear_password_reset_token()
                
                return Response({
                    'success': True,
                    'message': 'Password has been reset successfully. You can now log in with your new password.',
                    'user_email': user.email
                }, status=status.HTTP_200_OK)
                
            except User.DoesNotExist:
                return Response({
                    'success': False,
                    'error': 'Invalid password reset token.'
                }, status=status.HTTP_400_BAD_REQUEST)
            except Exception as e:
                return Response({
                    'success': False,
                    'error': f'Server error: {str(e)}'
                }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        
        return Response({
            'success': False,
            'errors': serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)
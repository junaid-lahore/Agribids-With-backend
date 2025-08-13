
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import IsAuthenticated
from .serializers import LoginSerializer
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth import get_user_model
from django.contrib.auth.hashers import make_password
from django.shortcuts import render, redirect
from django.core.files.storage import default_storage
from django.core.files.base import ContentFile
import os

User = get_user_model()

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
            login_id = request.POST.get('loginId')  # Can be email or phone
            password = request.POST.get('password')
            user_type = request.POST.get('userType', 'farmer')
            
            # Enhanced validation
            if not login_id or not password:
                return render(request, 'login.html', {
                    'error': 'Login ID and password are required',
                    'form_data': request.POST
                })
            
            # Authenticate user (assuming email for now)
            user = authenticate(request, email=login_id, password=password)
            
            if user is not None:
                from django.contrib.auth import login
                login(request, user)
                
                # Store user data in session for dashboard
                request.session['user_name'] = user.name
                request.session['user_type'] = user_type
                request.session['login_success'] = True
                
                # Redirect to dashboard with success message
                return redirect('farmer_dashboard')
            else:
                return render(request, 'login.html', {
                    'error': 'Invalid login credentials. Please check your email and password.',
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
            
            # Log the user in automatically
            from django.contrib.auth import login
            login(request, user)
            
            # Store user data in session for dashboard
            request.session['user_name'] = user.name
            request.session['registration_success'] = True
            
            # Redirect to dashboard with success message
            return redirect('farmer_dashboard')
            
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
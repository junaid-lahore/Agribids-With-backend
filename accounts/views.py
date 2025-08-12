
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import IsAuthenticated
from .serializers import LoginSerializer
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth import get_user_model
from django.contrib.auth.hashers import make_password
from django.shortcuts import render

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
            email = request.POST.get('email')
            password = request.POST.get('password')
            
            # Basic validation
            if not email or not password:
                return render(request, 'login.html', {
                    'error': 'Email and password are required',
                    'form_data': request.POST
                })
            
            # Authenticate user
            user = authenticate(request, email=email, password=password)
            
            if user is not None:
                from django.contrib.auth import login
                login(request, user)
                return render(request, 'login.html', {
                    'success': f'Welcome back, {user.name}! You are now logged in.',
                    'show_success': True,
                    'user': user
                })
            else:
                return render(request, 'login.html', {
                    'error': 'Invalid email or password',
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
            
            # Basic validation
            if not all([name, email, password, confirm_password]):
                return render(request, 'register.html', {
                    'error': 'All fields are required',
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
            
            # Create user
            user = User.objects.create_user(
                email=email,
                password=password,
                name=name
            )
            
            return render(request, 'register.html', {
                'success': 'Account created successfully! You can now login.',
                'show_success': True
            })
            
        except Exception as e:
            return render(request, 'register.html', {
                'error': f'Error creating account: {str(e)}',
                'form_data': request.POST
            })
    
    return render(request, 'register.html')
from django.urls import path
from .views import SignupView, LoginView, ProtectedView, PasswordResetRequestView, PasswordResetConfirmView


urlpatterns = [
    path('signup/', SignupView.as_view(), name='signup'),
    path('login/', LoginView.as_view(), name='login'),  
    path('protected/', ProtectedView.as_view(), name='protected'),
    
    # Password Reset API Endpoints
    path('password-reset/request/', PasswordResetRequestView.as_view(), name='password_reset_request'),
    path('password-reset/confirm/', PasswordResetConfirmView.as_view(), name='password_reset_confirm'),
]

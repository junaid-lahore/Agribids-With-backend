from django.contrib import admin
from django.urls import path, include
from django.http import HttpResponse
from django.urls import path
from django.conf import settings
from django.conf.urls.static import static
from accounts import views

urlpatterns = [
    path('', views.home, name='home'),
    path('index.html', views.home, name='home_index'),  # Add this line for /index.html access
    path('pages/features.html', views.features, name='features'),
    path('pages/login.html', views.login_page, name='login_page'),
    path('pages/register.html', views.register_page, name='register_page'),
    path('agribid-product.html', views.product_page, name='product_page'),
    path('agribid-shop.html', views.shop_page, name='shop_page'),
    path('agribid-checkout.html', views.checkout_page, name='checkout_page'),
    path('cart.html', views.cart_page, name='cart_page'),
    path('farmer-dashboard.html', views.farmer_dashboard, name='farmer_dashboard'),  # Add farmer dashboard URL
    path('verify-email/<uuid:token>/', views.verify_email, name='verify_email'),  # Email verification URL
    path('resend-verification/', views.resend_verification, name='resend_verification'),  # Resend verification URL
    path('admin/', admin.site.urls),                                     
    path('api/accounts/', include('accounts.urls')), 
    path('test/', lambda request: HttpResponse("Test OK")),                   
]

# Add media URLs for development
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
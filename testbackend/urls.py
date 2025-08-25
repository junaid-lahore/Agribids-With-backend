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
    path('agribid-checkout/', views.checkout_page, name='checkout_page_url'),  # Add checkout/ URL pattern
    path('cart.html', views.cart_page, name='cart_page'),
    path('cart/', views.cart_page, name='cart_url'),  # Add cart/ URL pattern
    path('farmer-dashboard.html', views.farmer_dashboard, name='farmer_dashboard'),  # Add farmer dashboard URL
    path('test-buttons.html', views.test_buttons_page, name='test_buttons_page'),  # Test buttons page
    path('test-cart-debug.html', views.test_cart_debug_page, name='test_cart_debug_page'),  # Test cart debug page
    path('test-homepage-debug.html', views.test_homepage_debug_page, name='test_homepage_debug_page'),  # Test homepage debug page
    path('test-cart-functionality.html', views.test_cart_functionality_page, name='test_cart_functionality_page'),  # Test cart functionality page
    path('simple-cart-test.html', views.simple_cart_test_page, name='simple_cart_test_page'),  # Simple cart test page
    path('order-details.html', views.order_details_page, name='order_details_page'),  # Order details page
    path('order/', views.order_details_page, name='order_details_url'),  # Order details URL
    path('verify-email/<uuid:token>/', views.verify_email, name='verify_email'),  # Email verification URL
    path('resend-verification/', views.resend_verification, name='resend_verification'),  # Resend verification URL
    path('admin/', admin.site.urls),                                     
    path('api/accounts/', include('accounts.urls')), 
    path('test/', lambda request: HttpResponse("Test OK")),                   
]

# Add media URLs for development
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
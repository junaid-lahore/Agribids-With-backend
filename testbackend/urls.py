from django.contrib import admin
from django.urls import path, include
from django.http import HttpResponse
from django.urls import path
from accounts import views

urlpatterns = [
    path('', views.home, name='home'),
    path('pages/features.html', views.features, name='features'),
    path('pages/login.html', views.login_page, name='login_page'),
    path('pages/register.html', views.register_page, name='register_page'),
    path('admin/', admin.site.urls),                                     
    path('api/accounts/', include('accounts.urls')), 
    path('test/', lambda request: HttpResponse("Test OK")),                   
]
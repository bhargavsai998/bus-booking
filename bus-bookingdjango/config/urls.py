
from django.contrib import admin
from django.urls import path, include
from accounts.views import EmailLoginView
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path('admin/', admin.site.urls),

    path('api/', include('accounts.urls')),

    path('api/login/', EmailLoginView.as_view(), name='login'),
    path('api/bookings/', include('bookings.urls')),

    path(
        'api/token/refresh/',
        TokenRefreshView.as_view(),
        name='token_refresh'
    ),
]

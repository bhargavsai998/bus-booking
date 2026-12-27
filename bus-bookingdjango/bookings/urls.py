
from django.urls import path
from .views import BookingCreateView, MyBookingsView,CancelBookingView

urlpatterns = [
    path('create/', BookingCreateView.as_view(), name='booking-create'),
    path('my-bookings/', MyBookingsView.as_view(), name='my-bookings'),
    path('cancel/<int:pk>/', CancelBookingView.as_view()),

]

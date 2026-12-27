from django.contrib import admin

# Register your models here.
from django.contrib import admin
from .models import Booking

@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = (
        'pnr',
        'user',
        'bus_name',
        'source',
        'destination',
        'journey_date',
        'total_amount',
    )
    search_fields = ('pnr', 'user__username', 'passenger_name')
    list_filter = ('journey_date',)
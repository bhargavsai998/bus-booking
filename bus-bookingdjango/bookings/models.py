from django.db import models
# Create your models here.

from django.db import models
from django.contrib.auth.models import User

from django.db import models

class Booking(models.Model):

    STATUS_CHOICES = [
        ('CONFIRMED', 'Confirmed'),
        ('CANCELLED', 'Cancelled'),
    ]

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='bookings'
    )

    bus_name = models.CharField(max_length=150)
    source = models.CharField(max_length=100)
    destination = models.CharField(max_length=100)
    journey_date = models.DateField()
    seats = models.JSONField()
    passenger_name = models.CharField(max_length=150)
    passenger_phone = models.CharField(max_length=15)
    total_amount = models.DecimalField(max_digits=10, decimal_places=2)
    pnr = models.CharField(max_length=20, unique=True)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='CONFIRMED'
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.pnr

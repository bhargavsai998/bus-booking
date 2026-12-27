from django.shortcuts import render

# Create your views here.

import uuid

from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from rest_framework.response import Response

from .models import Booking
from .serializers import BookingSerializer


# Create Booking
class BookingCreateView(generics.CreateAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        pnr = uuid.uuid4().hex[:10].upper()

        serializer.save(
            user=self.request.user,
            pnr=pnr
        )


# Display My Bookings
class MyBookingsView(generics.ListAPIView):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Booking.objects.filter(user=self.request.user)


# Cancel Booking
class CancelBookingView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, pk):

        try:
            booking = Booking.objects.get(
                id=pk,
                user=request.user
            )

            if booking.status == 'CANCELLED':
                return Response(
                    {'message': 'Booking already cancelled.'},
                    status=status.HTTP_400_BAD_REQUEST
                )

            booking.status = 'CANCELLED'
            booking.save(update_fields=['status'])

            return Response({
                'message': 'Booking cancelled successfully!',
                'status': booking.status
            }, status=status.HTTP_200_OK)

        except Booking.DoesNotExist:
            return Response(
                {'error': 'Booking not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

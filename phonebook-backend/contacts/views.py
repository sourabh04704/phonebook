from django.shortcuts import render
from django.contrib.auth.models import User
from rest_framework import viewsets, status, generics
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework.views import APIView

from .models import Contact
from .serializers import ContactSerializer, UserRegistrationSerializer
from .permissions import IsAdminOrReadOnly

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = [AllowAny]
    serializer_class = UserRegistrationSerializer


    def post(self, request):
        serializer = UserRegistrationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(
            {"detail": "User registered. You can now obtain a token."},
            status=status.HTTP_201_CREATED,
        )

class ContactViewSet(viewsets.ModelViewSet):
    serializer_class = ContactSerializer
    permission_classes = [IsAdminOrReadOnly]

    def get_queryset(self):
        user = self.request.user
        # Admin sees all contacts
        if user.is_staff or user.is_superuser:
            return Contact.objects.all().order_by("-created_at")
        # Regular user sees only contacts in their location
        user_location = getattr(getattr(user, "profile", None), "location", None)
        return Contact.objects.filter(location=user_location).order_by("-created_at")

    def perform_create(self, serializer):
        user = self.request.user
        if user.is_staff or user.is_superuser:
            # admin can create anywhere, but keep track of who created it
            serializer.save(created_by=user)
        else:
            # normal user → force contact into their own location
            serializer.save(
                created_by=user,
                location=user.profile.location
            )


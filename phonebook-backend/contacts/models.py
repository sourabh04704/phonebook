from django.db import models
from django.contrib.auth.models import User

class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    location = models.CharField(max_length=100)

    def __str__(self):
        return f"{self.user.username} @ {self.location}"

class Contact(models.Model):
    full_name = models.CharField(max_length=120)
    phone_number = models.CharField(max_length=40)
    address = models.CharField(max_length=255, blank=True)
    location = models.CharField(max_length=100)
    created_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.full_name} ({self.location})"


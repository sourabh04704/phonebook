from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Profile, Contact

class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = Profile
        fields = ["location"]

class ContactSerializer(serializers.ModelSerializer):
    class Meta:
        model = Contact
        fields = [
            "id",
            "full_name",
            "phone_number",
            "address",
            "location",
            "created_by",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "created_by", "created_at", "updated_at"]
        

class UserRegistrationSerializer(serializers.ModelSerializer):
    # collect location when user registers
    #location = serializers.CharField(write_only=True, max_length=100)
    contact = ContactSerializer(write_only=True)

    class Meta:
        model = User
        fields = ["username", "password", "email","contact"]
        extra_kwargs = {"password": {"write_only": True}}

    def create(self, validated_data):
        #location = validated_data.pop("location")
        password = validated_data.pop("password")
        contact_data = validated_data.pop("contact")
        user = User(**validated_data)
        user.set_password(password)   # store password securely
        user.save()
        location = contact_data.get("location")
        Profile.objects.create(user=user, location=location)
        # create contact (set created_by = user)
        Contact.objects.create(created_by=user, **contact_data)
        return user
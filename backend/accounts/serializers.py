from rest_framework import serializers
from django.contrib.auth.models import User
from .models import StudentProfile


class RegisterSerializer(serializers.ModelSerializer):
    name = serializers.CharField()
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['name', 'email', 'password']

    def create(self, validated_data):
        name = validated_data['name']
        email = validated_data['email']
        password = validated_data['password']

        user = User.objects.create_user(
            username=email,
            email=email,
            password=password,
            first_name=name
        )

        StudentProfile.objects.create(
            user=user,
            name=name,
            email=email
        )

        return user
class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)        
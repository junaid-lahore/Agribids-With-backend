from rest_framework import serializers
from .models import CustomUser
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.contrib.auth import get_user_model

User = get_user_model()

class SignupSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = CustomUser
        fields = ['email', 'name','password']

    def validate_password(self, value):
        try:
            validate_password(value)
        except ValidationError as e:
            raise serializers.ValidationError(e.messages)
        return value

    def create(self, validated_data):
        user = CustomUser.objects.create_user(
            email=validated_data['email'],
            password=validated_data['password'],
            name=validated_data.get('name', ''),
        )
        return user

class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

class PasswordResetRequestSerializer(serializers.Serializer):
    """
    Serializer for requesting password reset.
    Validates email and checks if user exists.
    """
    email = serializers.EmailField()
    
    def validate_email(self, value):
        """
        Check if user with this email exists
        """
        try:
            user = User.objects.get(email=value)
            return value
        except User.DoesNotExist:
            raise serializers.ValidationError(
                "No account found with this email address."
            )

class PasswordResetConfirmSerializer(serializers.Serializer):
    """
    Serializer for confirming password reset with token and new password.
    """
    token = serializers.UUIDField()
    new_password = serializers.CharField(
        min_length=8,
        write_only=True,
        style={'input_type': 'password'}
    )
    confirm_password = serializers.CharField(
        min_length=8,
        write_only=True,
        style={'input_type': 'password'}
    )
    
    def validate_token(self, value):
        """
        Validate that token exists and is not expired
        """
        try:
            user = User.objects.get(password_reset_token=value)
            if not user.is_password_reset_token_valid():
                raise serializers.ValidationError(
                    "Password reset token has expired. Please request a new one."
                )
            return value
        except User.DoesNotExist:
            raise serializers.ValidationError(
                "Invalid password reset token."
            )
    
    def validate_new_password(self, value):
        """
        Validate password using Django's password validators
        """
        try:
            validate_password(value)
            return value
        except ValidationError as e:
            raise serializers.ValidationError(e.messages)
    
    def validate(self, attrs):
        """
        Check that passwords match
        """
        if attrs['new_password'] != attrs['confirm_password']:
            raise serializers.ValidationError({
                'confirm_password': 'Passwords do not match.'
            })
        return attrs
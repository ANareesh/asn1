from rest_framework import serializers
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from rest_framework.validators import UniqueValidator
from django.contrib.auth import get_user_model
from rest_framework import serializers
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import get_user_model
from django.contrib.auth.tokens import PasswordResetTokenGenerator
from django.utils.encoding import smart_str, force_bytes, DjangoUnicodeDecodeError
from django.utils.http import urlsafe_base64_encode, urlsafe_base64_decode
from django.core.mail import send_mail
from django.conf import settings
from django.contrib.auth.models import User
from django.contrib.auth.tokens import PasswordResetTokenGenerator
from django.utils.encoding import force_bytes, smart_str
from django.utils.http import urlsafe_base64_encode, urlsafe_base64_decode
from django.core.mail import send_mail, BadHeaderError
from django.conf import settings
from rest_framework import serializers
import re
from rest_framework import serializers
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError as DjangoValidationError

User = get_user_model()

class RegisterSerializer(serializers.ModelSerializer):
    password2 = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ["username", "email", "phone", "password", "password2", "role"]
        extra_kwargs = {"password": {"write_only": True}}

    def validate(self, data):
        # Check password match
        if data["password"] != data["password2"]:
            raise serializers.ValidationError({"password": "Passwords do not match."})

        # Run Django’s built-in password validators
        try:
            validate_password(data["password"], user=User(username=data["username"], email=data["email"]))
        except DjangoValidationError as e:
            raise serializers.ValidationError({"password": list(e.messages)})

        return data

    def create(self, validated_data):
        password = validated_data.pop("password")   # extract password
        validated_data.pop("password2", None)       # remove password2 safely

        # Check if any admin exists in DB
        admin_exists = User.objects.filter(role="admin").exists()
        request = self.context.get("request")

        # First registered user becomes admin automatically
        if not admin_exists:
            validated_data["role"] = "admin"
        else:
            # Only admins can create elevated roles
            if validated_data.get("role") != "customer":
                if not request or not request.user.is_authenticated or request.user.role != "admin":
                    raise serializers.ValidationError(
                        "Only admins can create users with this role."
                    )

        # ✅ Proper user creation
        user = User(**validated_data)
        user.set_password(password)  # ensures hashing
        user.save()
        return user

# -------------------- Login Serializer --------------------
# class LoginSerializer(serializers.Serializer):
#     username = serializers.CharField(required=True)
#     password = serializers.CharField(write_only=True, required=True)

#     def validate(self, data):
#         username = data.get("username")
#         password = data.get("password")

#         if not username or not password:
#             raise serializers.ValidationError("Both username and password are required.")

#         user = authenticate(username=username, password=password)
#         if not user:
#             raise serializers.ValidationError("Invalid username or password.")

#         refresh = RefreshToken.for_user(user)
#         return {
#             "refresh": str(refresh),
#             "access": str(refresh.access_token),
#             "username": user.username,
#             "role": user.role,
#         }
from rest_framework import serializers
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken


# ✅ helper function to generate tokens
def get_tokens_for_user(user):
    refresh = RefreshToken.for_user(user)
    return {
        "refresh": str(refresh),
        "access": str(refresh.access_token),
    }


class LoginSerializer(serializers.Serializer):
    username = serializers.CharField(required=True)
    password = serializers.CharField(write_only=True, required=True)

    def validate(self, data):
        username = data.get("username")
        password = data.get("password")

        if not username or not password:
            raise serializers.ValidationError("Both username and password are required.")

        user = authenticate(username=username, password=password)
        if not user:
            raise serializers.ValidationError("Invalid username or password.")

        # ✅ use helper function
        tokens = get_tokens_for_user(user)

        return {
            **tokens,
            "username": user.username,
            "role": user.role,
        }


# -------------------- Logout Serializer --------------------
class LogoutSerializer(serializers.Serializer):
    refresh = serializers.CharField()

    def validate(self, data):
        if not data.get("refresh"):
            raise serializers.ValidationError("Refresh token is required.")
        return data

    def save(self, **kwargs):
        try:
            refresh_token = self.validated_data["refresh"]
            token = RefreshToken(refresh_token)
            token.blacklist()
        except Exception as e:
            raise serializers.ValidationError({"error": str(e)})


# -------------------- Forgot Password Serializer --------------------
class ForgotPasswordSerializer(serializers.Serializer):
    email = serializers.EmailField()

    def validate_email(self, value):
        if not User.objects.filter(email=value).exists():
            raise serializers.ValidationError("No user found with this email address.")
        return value

    def save(self):
        email = self.validated_data["email"]
        user = User.objects.get(email=email)

        # Generate uid + token
        uidb64 = urlsafe_base64_encode(force_bytes(user.pk))
        token = PasswordResetTokenGenerator().make_token(user)
        reset_link = f"{settings.FRONTEND_URL}/reset-password/{uidb64}/{token}"

        subject = "Reset Your Password"
        message = (
            f"Hi {user.username},\n\n"
            f"We received a request to reset your password.\n"
            f"Click the link below to set a new password:\n{reset_link}\n\n"
            f"If you didn’t request this, please ignore this email."
        )

        try:
            send_mail(
                subject=subject,
                message=message,
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[user.email],
                fail_silently=False,
            )
        except BadHeaderError:
            raise serializers.ValidationError("Invalid header found in email.")
        except Exception as e:
            raise serializers.ValidationError(f"Failed to send reset email: {str(e)}")

        return {"message": "Password reset link has been sent to your email."}


# -------------------- Reset Password Serializer --------------------
class ResetPasswordSerializer(serializers.Serializer):
    password = serializers.CharField(write_only=True, min_length=8)
    password2 = serializers.CharField(write_only=True, min_length=8)

    def validate(self, data):
        if data["password"] != data["password2"]:
            raise serializers.ValidationError({"password2": "Passwords do not match."})

        # Basic strength checks
        if len(data["password"]) < 8:
            raise serializers.ValidationError({"password": "Password must be at least 8 characters long."})
        if not any(char.isdigit() for char in data["password"]):
            raise serializers.ValidationError({"password": "Password must contain at least one digit."})
        if not any(char.isalpha() for char in data["password"]):
            raise serializers.ValidationError({"password": "Password must contain at least one letter."})

        return data

    def save(self, uidb64, token):
        try:
            uid = force_str(urlsafe_base64_decode(uidb64))
            user = User.objects.get(pk=uid)
        except (User.DoesNotExist, ValueError, TypeError, DjangoUnicodeDecodeError):
            raise serializers.ValidationError({"error": "Invalid reset link."})

        if not PasswordResetTokenGenerator().check_token(user, token):
            raise serializers.ValidationError({"error": "Invalid or expired reset token."})

        user.set_password(self.validated_data["password"])
        user.save()
        return {"message": "Password has been reset successfully."}

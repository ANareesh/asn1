# models.py
from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    phone = models.CharField(max_length=15, unique=True,null=True, blank=True)
    role = models.CharField(
        max_length=20,
        choices=[
            ("customer", "Customer"),
            ("admin", "Admin"),
            ("manager", "Manager"),
            ("agent", "DeliveryAgent"),
        ],
        default="customer"
    )

    def save(self, *args, **kwargs):
        # If superuser/staff, force role = admin
        if self.is_superuser or self.is_staff:
            self.role = "admin"
        super().save(*args, **kwargs)

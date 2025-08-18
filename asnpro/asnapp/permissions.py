from rest_framework.permissions import BasePermission


class IsAdmin(BasePermission):
    """Allow only admin users"""
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.role == "admin")


class IsManager(BasePermission):
    """Allow only manager users"""
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.role == "manager")


class IsAgent(BasePermission):
    """Allow only delivery agents"""
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.role == "agent")


class IsAdminOrManager(BasePermission):
    """Allow admin or manager users"""
    def has_permission(self, request, view):
        return bool(
            request.user
            and request.user.is_authenticated
            and request.user.role in ["admin", "manager"]
        )

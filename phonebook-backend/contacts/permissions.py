from rest_framework import permissions

class IsAdminOrReadOnly(permissions.BasePermission):
    def has_permission(self, request, view):
        # Read (GET, HEAD, OPTIONS) is allowed for any authenticated user
        if request.method in permissions.SAFE_METHODS:
            return request.user and request.user.is_authenticated
        # Write (POST, PUT, DELETE) is allowed only for staff/admin
        return request.user and request.user.is_staff

from rest_framework.decorators import api_view, authentication_classes, permission_classes
from rest_framework.authentication import TokenAuthentication
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from .serializers import RegisterSerializer, LoginSerializer
from django.contrib.auth import authenticate
from rest_framework.authtoken.models import Token


# STUDENT REGISTRATION
@api_view(['POST'])
def register_student(request):

    serializer = RegisterSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()

        return Response(
            {
                "message": "Student registered successfully!"
            },
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


# STUDENT LOGIN
@api_view(['POST'])
def login_student(request):

    serializer = LoginSerializer(data=request.data)

    if serializer.is_valid():

        email = serializer.validated_data['email']
        password = serializer.validated_data['password']

        user = authenticate(
            username=email,
            password=password
        )

        if user is not None:

            token, created = Token.objects.get_or_create(user=user)

            return Response(
                {
                    "message": "Login Successful!",
                    "token": token.key,
                    "name":user.first_name,
                    "email": user.email,
                },
                status=status.HTTP_200_OK
            )

        return Response(
            {
                "message": "Invalid Email or Password!",
                 "token": token.key,
                "email": user.email,
                 "name": user.first_name,
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )
# STUDENT LOGOUT
@api_view(['POST'])
@authentication_classes([TokenAuthentication])
@permission_classes([IsAuthenticated])
def logout_student(request):

    request.user.auth_token.delete()

    return Response(
        {
            "message": "Logout Successful!"
        },
        status=status.HTTP_200_OK
    )    
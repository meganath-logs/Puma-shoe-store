from django.shortcuts import render
from django.http import HttpResponse
from rest_framework import response,decorators
from django.contrib.auth.models import User

# Create your views here.
def home(request):
    return HttpResponse("Hello puma app hello world....!")

@decorators.api_view(['GET'])
def Newcollections(request):
    Newcollectiondata =[
        {'name': 'Air Runner', 'price': 3999, 'icon': '👟'},
        {'name': 'Street Sneakers', 'price': 3499, 'icon': '👟'},
        {'name': 'Trekking Boots', 'price': 4499, 'icon': '🥾'},
        {'name': 'Party Heels','price': 2999, 'icon': '👠'},
        {'name': 'Summer Sandals', 'price': 1499, 'icon': '👡'},
        {'name': 'Classic Loafers', 'price': 2299, 'icon': '👞'},
        {'name': 'Retro Sneakers', 'price': 3299, 'icon': '👟'},
        {'name': 'Winter Boots', 'price': 4999, 'icon': '👢'},
        {'name': 'Comfort Flats', 'price': 1399, 'icon': '🥿'},
        {'name': 'Beach Slippers', 'price': 599, 'icon': '🩴'},
        {'name': 'Office Shoes', 'price': 2899, 'icon': '👞'},
        {'name': 'Trail Runner', 'price': 3799, 'icon': '👟'},
    ];

    return response.Response(Newcollectiondata)

@decorators.api_view(['POST'])
def signup(request):
    name = request.data.get('name', '').strip()
    email = request.data.get('email', '').strip()
    password = request.data.get('password', '')

    if not name or not email or len(password) < 6:
        return response.Response({'message': 'Details sariya kudunga'}, status=400)
    if User.objects.filter(username=email).exists():
        return response.Response({'message': 'Email already irukku'}, status=400)

    User.objects.create_user(username=email, email=email, password=password, first_name=name)
    return response.Response({'message': 'Signup successful!'})

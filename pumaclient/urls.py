from django.urls import path
from .views import home,Newcollections,signup
urlpatterns =[
    path('',home,name='home'),
    path('new/',Newcollections,name='new'),
    path('api/newcollections/',Newcollections,),
    path('api/signup/',signup),
]
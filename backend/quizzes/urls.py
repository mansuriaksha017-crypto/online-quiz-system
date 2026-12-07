from django.urls import path
from .views import get_quizzes, get_questions, quiz_detail, question_detail

urlpatterns = [
    # Quiz CRUD
    path('list/', get_quizzes, name='get_quizzes'),
    path('<int:quiz_id>/', quiz_detail, name='quiz_detail'),

    # Question CRUD
    path('<int:quiz_id>/questions/', get_questions, name='get_questions'),
    path('questions/<int:question_id>/', question_detail, name='question_detail'),
]
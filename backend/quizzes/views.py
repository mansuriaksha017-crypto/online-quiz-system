from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .models import Quiz, Question
from .serializers import QuizSerializer, QuestionSerializer


# QUIZ CRUD

@api_view(['GET', 'POST'])
def get_quizzes(request):

    if request.method == 'GET':
        quizzes = Quiz.objects.all()
        serializer = QuizSerializer(quizzes, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        serializer = QuizSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


@api_view(['GET', 'PUT', 'DELETE'])
def quiz_detail(request, quiz_id):

    quiz = get_object_or_404(Quiz, id=quiz_id)

    if request.method == 'GET':
        serializer = QuizSerializer(quiz)
        return Response(serializer.data)

    elif request.method == 'PUT':
        serializer = QuizSerializer(quiz, data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    elif request.method == 'DELETE':
        quiz.delete()
        return Response(
            {"message": "Quiz deleted successfully"},
            status=status.HTTP_200_OK
        )


# QUESTION CREATE AND READ API

@api_view(['GET', 'POST'])
def get_questions(request, quiz_id):

    quiz = get_object_or_404(Quiz, id=quiz_id)

    if request.method == 'GET':
        questions = Question.objects.filter(quiz=quiz)
        serializer = QuestionSerializer(questions, many=True)
        return Response(serializer.data)

    elif request.method == 'POST':
        question_data = request.data.copy()
        question_data['quiz'] = quiz.id

        serializer = QuestionSerializer(data=question_data)

        if serializer.is_valid():
            serializer.save()
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


# QUESTION UPDATE AND DELETE API

@api_view(['GET', 'PUT', 'DELETE'])
def question_detail(request, question_id):

    question = get_object_or_404(Question, id=question_id)

    if request.method == 'GET':
        serializer = QuestionSerializer(question)
        return Response(serializer.data)

    elif request.method == 'PUT':
        serializer = QuestionSerializer(
            question,
            data=request.data
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

    elif request.method == 'DELETE':
        question.delete()
        return Response({
            "message": "Question deleted successfully"
        })
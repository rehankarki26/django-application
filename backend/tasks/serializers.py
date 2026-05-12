from rest_framework import serializers
from .models import Task, TaskUpdate
from accounts.serializers import UserSerializer

class TaskUpdateSerializer(serializers.ModelSerializer):
    updated_by_name = serializers.CharField(source='updated_by.full_name', read_only=True)
    
    class Meta:
        model = TaskUpdate
        fields = ['id', 'task', 'updated_by', 'updated_by_name', 'progress_note', 'updated_at']

class TaskSerializer(serializers.ModelSerializer):
    updates = TaskUpdateSerializer(many=True, read_only=True)
    assigned_to_name = serializers.CharField(source='assigned_to.full_name', read_only=True)
    assigned_by_name = serializers.CharField(source='assigned_by.full_name', read_only=True)
    
    class Meta:
        model = Task
        fields = '__all__'

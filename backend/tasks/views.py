from rest_framework import viewsets, views
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status
from .models import Task, TaskUpdate
from .serializers import TaskSerializer, TaskUpdateSerializer
from accounts.models import User
from teams.models import Team
from notifications.models import Notification

class TaskViewSet(viewsets.ModelViewSet):
    serializer_class = TaskSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'BOSS':
            return Task.objects.all()
        elif user.role == 'MANAGER':
            return Task.objects.filter(assigned_by=user) | Task.objects.filter(assigned_to=user)
        return Task.objects.filter(assigned_to=user)

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        
        # Create notification for assigned user when task is created
        task = serializer.instance
        notification_message = f"New task assigned to you: '{task.title}' (Priority: {task.priority}, Deadline: {task.deadline.strftime('%Y-%m-%d')})"
        Notification.objects.create(
            user=task.assigned_to,
            message=notification_message
        )
        
        headers = self.get_success_headers(serializer.data)
        return Response(serializer.data, status=status.HTTP_201_CREATED, headers=headers)

class TaskUpdateViewSet(viewsets.ModelViewSet):
    serializer_class = TaskUpdateSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'BOSS':
            return TaskUpdate.objects.all()
        elif user.role == 'MANAGER':
            return TaskUpdate.objects.filter(
                task__assigned_by=user
            ) | TaskUpdate.objects.filter(
                task__assigned_to=user
            )
        return TaskUpdate.objects.filter(task__assigned_to=user)

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        
        # Create notification for task assigned user
        task_update = serializer.instance
        task = task_update.task
        
        # Send notification to the user assigned to the task
        if task.assigned_to != request.user:
            notification_message = f"Task '{task.title}' has been updated by {request.user.full_name}: {task_update.progress_note[:50]}..."
            Notification.objects.create(
                user=task.assigned_to,
                message=notification_message
            )
        
        headers = self.get_success_headers(serializer.data)
        return Response(serializer.data, status=status.HTTP_201_CREATED, headers=headers)

class DashboardStatsView(views.APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        stats = {}
        if user.role == 'BOSS':
            stats['total_users'] = User.objects.count()
            stats['total_teams'] = Team.objects.count()
            stats['total_tasks'] = Task.objects.count()
            stats['completed_tasks'] = Task.objects.filter(status='Completed').count()
        elif user.role == 'MANAGER':
            stats['total_team_tasks'] = Task.objects.filter(assigned_by=user).count()
            stats['completed_team_tasks'] = Task.objects.filter(assigned_by=user, status='Completed').count()
        else:
            stats['my_tasks'] = Task.objects.filter(assigned_to=user).count()
            stats['my_completed_tasks'] = Task.objects.filter(assigned_to=user, status='Completed').count()
            
        return Response(stats)

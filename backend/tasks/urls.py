from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import TaskViewSet, TaskUpdateViewSet, DashboardStatsView

router = DefaultRouter()
router.register(r'updates', TaskUpdateViewSet, basename='taskupdate')
router.register(r'', TaskViewSet, basename='task')

urlpatterns = [
    path('dashboard-stats/', DashboardStatsView.as_view(), name='dashboard-stats'),
    path('', include(router.urls)),
]

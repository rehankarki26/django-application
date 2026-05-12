from django.db import models
from accounts.models import User

class Team(models.Model):
    team_name = models.CharField(max_length=255)
    manager = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, related_name='managed_teams')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.team_name

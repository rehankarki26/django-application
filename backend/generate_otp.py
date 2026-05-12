import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'config.settings')
django.setup()

from accounts.models import User
import random

user = User.objects.get(email='rehankarki12@gmail.com')
new_otp = str(random.randint(100000, 999999))
user.otp_code = new_otp
user.save()
print(f'New OTP for {user.email}: {new_otp}')

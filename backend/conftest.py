import sys
import os

# Guarantee user site packages in sys.path for test runner
user_site = r"C:\Users\harsh\AppData\Roaming\Python\Python313\site-packages"
if user_site not in sys.path and os.path.exists(user_site):
    sys.path.insert(0, user_site)

# Guarantee backend directory in sys.path
backend_dir = os.path.abspath(os.path.dirname(__file__))
if backend_dir not in sys.path:
    sys.path.insert(0, backend_dir)

import sys
import os
import site

# Use site.addsitedir to register user site-packages into python's import path
user_site = os.path.expanduser(r"~\AppData\Roaming\Python\Python313\site-packages")
if os.path.exists(user_site):
    site.addsitedir(user_site)

backend_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
if backend_dir not in sys.path:
    sys.path.insert(0, backend_dir)

import pytest

if __name__ == "__main__":
    sys.exit(pytest.main(["-v", "tests"]))

function loginCallback(success) {
      if (success) {
        window.location.href = "main.html";
      } else {
        document.getElementById("error-msg").innerText = "Invalid credentials.";
      }
    }

    document.getElementById("loginForm").addEventListener("submit", function(e) {
      e.preventDefault();
      const user = document.getElementById("username").value.trim();
      const pass = document.getElementById("password").value.trim();

      
      if (user === "admin" && pass === "12345") {
        loginCallback(true);
      } else {
        loginCallback(false);
      }
    });
     
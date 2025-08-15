function registerUser() {
    let username = document.querySelector("input[name='NewUserName']").value;
    let email = document.querySelector("input[name='Email']").value;
    let password = document.querySelector("input[name='NewPassword']").value;

    fetch("/register", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({username, email, password})
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            Swal.fire("Başarılı!", "Hesap oluşturuldu!", "success").then(() => {
                window.location.reload();
            });
        } else {
            Swal.fire("Hata!", data.message, "error");
        }
    });
}

function loginUser() {
    let username = document.querySelector("input[name='UserName']").value;
    let password = document.querySelector("input[name='Password']").value;

    fetch("/login", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({username, password})
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            Swal.fire("Başarılı!", "Giriş yapıldı!", "success").then(() => {
                window.location.href = data.redirect;
            });
        } else {
            Swal.fire("Hata!", data.message, "error");
        }
    });
}
function toggleAuthMode() {
    let modalTitle = document.querySelector(".modal-header h2");
    let formContainer = document.getElementById("loginForm");
    let toggleText = document.getElementById("toggleText");
    let toggleButton = document.getElementById("toggleButton");

    if (modalTitle.textContent === "Giriş Yap") {
        // Kayıt ol ekranını aç
        modalTitle.textContent = "Kayıt Ol";
        formContainer.innerHTML = `
            <div class="field">
                <label>Kullanıcı Adı</label>
                <input type="text" name="NewUserName">
            </div>
            <div class="field">
                <label>E-Posta</label>
                <input type="email" name="Email">
            </div>
            <div class="field">
                <label>Şifre</label>
                <input type="password" name="NewPassword">
            </div>
            <button class="loginSubmitBtn" onclick="registerUser()">Kaydol</button>
        `;
        toggleText.textContent = "Zaten bir üyeliğiniz var mı?";
        toggleButton.textContent = "Hemen Giriş Yap";
    } else {
        // Giriş ekranına dön
        modalTitle.textContent = "Giriş Yap";
        formContainer.innerHTML = `
            <div class="field">
                <label>Kullanıcı Adı</label>
                <input type="text" name="UserName">
            </div>
            <div class="field loginPassword">
                <label>Parola</label>
                <input type="password" name="Password">
            </div>
            <button class="loginSubmitBtn" onclick="loginUser()">Giriş Yap</button>
        `;
        toggleText.textContent = "Halen bir üyeliğiniz yok mu?";
        toggleButton.textContent = "Hemen Ücretsiz Kaydol";
    }
}
// Şifre Gösterme / Gizleme İşlevi


// Şifremi Unuttum İşlevi
function togglePassword() {
    let passwordInput = document.getElementById("passwordInput");
    let icon = document.querySelector(".password-toggle");

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        icon.classList.remove("fa-eye");
        icon.classList.add("fa-eye-slash");
    } else {
        passwordInput.type = "password";
        icon.classList.remove("fa-eye-slash");
        icon.classList.add("fa-eye");
    }
}


// Şifremi Unuttum Fonksiyonu
function forgotPassword() {
    Swal.fire({
        title: "Şifremi Unuttum",
        text: "Şifrenizi sıfırlamak için e-posta adresinizi girin.",
        input: "email",
        inputPlaceholder: "E-posta adresinizi girin...",
        showCancelButton: true,
        confirmButtonText: "Gönder",
        preConfirm: (email) => {
            if (!email) {
                Swal.showValidationMessage("Lütfen geçerli bir e-posta girin!");
            }
        }
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire("Başarılı!", "Şifre sıfırlama e-postası gönderildi.", "success");
        }
    });
}

function toggleDropdown() {
    let dropdown = document.getElementById("userDropdown");
    dropdown.style.display = (dropdown.style.display === "block") ? "none" : "block";
}

// Sayfanın herhangi bir yerine tıklanınca menüyü kapat
document.addEventListener("click", function(event) {
    let dropdown = document.getElementById("userDropdown");
    let icon = document.querySelector(".user-icon");

    if (!icon.contains(event.target) && dropdown.style.display === "block") {
        dropdown.style.display = "none";
    }
});

/* FUNGSI LOGIN THE WESTERN PLATE */

/* untuk dapatkan borang login daripada HTML */

const loginForm = document.getElementById("loginForm");

// JALANKAN FUNGSI BILE USER TEKAN LOGIN //

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {

        // UNTUK ELAKKAN PAGES REFRESH SECARA AUTOMATIK
        event.preventDefault();

        //AMBIK USERNAME DAN PASS USER
        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;

        //RUANG UNTUK ERROR DISPLAY
        const error = document.getElementById("error");

        //SEMAK USERNAME DAN PASS DEMO
        if (username === "admin" && password === "12345") {

            // BAWA USER KE DASHBOARD PAGE
            window.location.href = "dashboard.html";

    } else {

        //DISPLAY MESEJ KLU INFORMATION TU SALAH
        error.textContent = "invalid username or password. Please try again.";

    }
});

}

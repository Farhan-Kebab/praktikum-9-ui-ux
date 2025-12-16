document.addEventListener('DOMContentLoaded', () => {
    const login = document.getElementById('login');
    const user = document.getElementById('user');
    const userError = document.getElementById('userError');
    const pw = document.getElementById('pw');
    const pwError = document.getElementById('pwError');

    if (!login) return;

    login.addEventListener('submit', (e) => {
        e.preventDefault();
        if (userError) userError.textContent = '';
        if (pwError) pwError.textContent = '';
        let valid = true;

        if (!user || user.value.trim() === '') {
            if (userError) userError.textContent = 'isi plis gak bisa kosong';
            valid = false;
        }
        if (!pw || pw.value.trim() === '') {
            if (pwError) pwError.textContent = 'isi plis gak bisa kosong';
            valid = false;
        }

        if (valid) {
            if (user.value.toLowerCase() !== 'ahmad2017') {
                if (userError) userError.textContent = 'salah username';
                valid = false;
            }
            if (pw.value.toLowerCase() !== 'integrity') {
                if (pwError) pwError.textContent = 'salah password';
                valid = false;
            }
        }

        if (valid) {
            alert('login berhasil!');
            window.location.href = 'https://www.youtube.com';
        }
    });
});
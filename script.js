function validateForm() {
    let valid = true;
    const nama = document.getElementById('nama').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    // Reset pesan error
    document.getElementById('error-nama').textContent = '';
    document.getElementById('error-email').textContent = '';
    document.getElementById('error-password').textContent = '';

    if (nama === '') {
        document.getElementById('error-nama').textContent = 'Nama harus diisi!';
        valid = false;
    }
    if (email === '') {
        document.getElementById('error-email').textContent = 'Email harus diisi!';
        valid = false;
    }
    if (password === '') {
        document.getElementById('error-password').textContent = 'Password harus diisi!';
        valid = false;
    }

    if (valid) {
        alert('Pendaftaran berhasil!');
    }
    return valid; // Mencegah submit jika tidak valid
}
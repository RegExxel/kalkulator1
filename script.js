// Ambil elemen dari HTML
const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const addBtn = document.getElementById('addBtn');
const subtractBtn = document.getElementById('subtractBtn');
const multiplyBtn = document.getElementById('multiplyBtn');
const divideBtn = document.getElementById('divideBtn');
const resultBox = document.getElementById('result');

// Variabel untuk menyimpan operasi yang dipilih
let selectedOperation = null;

// Fungsi utama untuk menghitung
function calculate() {
    const num1 = num1Input.value.trim(); // ambil angka pertama
    const num2 = num2Input.value.trim(); // ambil angka kedua

    // Validasi input: harus angka dan tidak kosong
    if (num1 === "" || num2 === "" || isNaN(parseFloat(num1)) || isNaN(parseFloat(num2))) {
        resultBox.textContent = "Input tidak valid harap masukkan angka yang benar";
        resultBox.classList.add("error-message"); // tampilkan pesan error
        return;
    }

    resultBox.classList.remove("error-message"); // hapus error jika ada

    const num1Value = parseFloat(num1);
    const num2Value = parseFloat(num2);
    let result = 0;

    // Tentukan operasi berdasarkan tombol yang dipilihw
    switch(selectedOperation) {
        case 'add':       // tambah
            result = num1Value + num2Value;
            break;
        case 'subtract':  // kurang (selalu positif dengan Math.abs)
            result = Math.abs(num1Value - num2Value);
            break;
        case 'multiply':  // kali
            result = num1Value * num2Value;
            break;
        case 'divide':    // bagi (cek pembagi nol)
            if (num2Value !== 0) {
                result = num1Value / num2Value;
            } else {
                result = "Error: Tidak bisa dibagi 0";
                resultBox.classList.add("error-message");
            }
            break;
        default:
            result = 0;
    }

    // Efek animasi pada hasil
    resultBox.style.transform = 'scale(0.95)';
    setTimeout(() => {
        resultBox.textContent = typeof result === 'number' ? result.toLocaleString() : result;
        resultBox.style.transform = 'scale(1)';
    }, 100);
}

// Event tombol operasi → pilih operasi lalu hitung
addBtn.addEventListener('click', function() {
    selectedOperation = 'add';
    calculate();
});

subtractBtn.addEventListener('click', function() {
    selectedOperation = 'subtract';
    calculate();
});

multiplyBtn.addEventListener('click', function() {
    selectedOperation = 'multiply';
    calculate();
});

divideBtn.addEventListener('click', function() {
    selectedOperation = 'divide';
    calculate();
});

// Tekan Enter di input → langsung hitung (jika sudah pilih operasi)
num1Input.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && selectedOperation) {
        calculate();
    }
});
num2Input.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && selectedOperation) {
        calculate();
    }
});

// Animasi tombol operasi saat diklik (mengecil sebentar)
document.querySelectorAll('.operation-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 100);
    });
});

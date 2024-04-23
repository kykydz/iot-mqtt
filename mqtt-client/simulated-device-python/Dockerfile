# Gunakan gambar Python resmi versi 3.12-slim sebagai gambar dasar
FROM python:3.12-slim

# Set direktori kerja di dalam kontainer sebagai /app
WORKDIR /app

# Salin file Python (client.py) ke dalam kontainer di direktori /app
COPY client.py /app

# Salin file requirement.txt ke dalam kontainer di direktori /app
COPY requirement.txt /app

# Instal semua paket yang diperlukan yang tercantum dalam requirement.txt
RUN pip install --no-cache-dir -r requirement.txt

# Jalankan client.py saat kontainer diluncurkan menggunakan python3
CMD ["python3", "client.py"]

<script>
        // script.js
        document.addEventListener('DOMContentLoaded', function() {
            // Update current time
            function updateCurrentTime() {
                const now = new Date();
                const timeString = now.toString();
                document.getElementById('currentTime').textContent = timeString;
            }

            // Update time every second
            updateCurrentTime();
            setInterval(updateCurrentTime, 1000);

            // Handle form submission
            const messageForm = document.getElementById('messageForm');
            
            messageForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form data
                const nama = document.getElementById('nama').value;
                const tanggalLahir = document.getElementById('tanggalLahir').value;
                const jenisKelamin = document.querySelector('input[name="jenisKelamin"]:checked').value;
                const pesan = document.getElementById('pesan').value;
                
                // Format date
                const date = new Date(tanggalLahir);
                const formattedDate = date.toLocaleDateString('id-ID');
                
                // Update display
                document.getElementById('displayNama').textContent = nama;
                document.getElementById('displayTanggalLahir').textContent = formattedDate;
                document.getElementById('displayJenisKelamin').textContent = jenisKelamin;
                document.getElementById('displayPesan').textContent = pesan;
                
                // Show success message
                alert('Pesan berhasil dikirim!');
            });

            // Real-time form updates
            function updateDisplay() {
                const nama = document.getElementById('nama').value || 'Harfi Noviasn';
                const tanggalLahir = document.getElementById('tanggalLahir').value;
                const jenisKelamin = document.querySelector('input[name="jenisKelamin"]:checked')?.value || 'Laki-Laki';
                const pesan = document.getElementById('pesan').value || 'Izin Belajar buat Website';
                
                // Format date
                let formattedDate = '20/04/2024';
                if (tanggalLahir) {
                    const date = new Date(tanggalLahir);
                    formattedDate = date.toLocaleDateString('id-ID');
                }
                
                // Update display
                document.getElementById('displayNama').textContent = nama;
                document.getElementById('displayTanggalLahir').textContent = formattedDate;
                document.getElementById('displayJenisKelamin').textContent = jenisKelamin;
                document.getElementById('displayPesan').textContent = pesan;
            }

            // Add event listeners for real-time updates
            document.getElementById('nama').addEventListener('input', updateDisplay);
            document.getElementById('tanggalLahir').addEventListener('change', updateDisplay);
            document.querySelectorAll('input[name="jenisKelamin"]').forEach(radio => {
                radio.addEventListener('change', updateDisplay);
            });
            document.getElementById('pesan').addEventListener('input', updateDisplay);

            // Smooth scrolling for navigation
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', function(e) {
                    if (this.getAttribute('href').startsWith('#')) {
                        e.preventDefault();
                        const target = document.querySelector(this.getAttribute('href'));
                        if (target) {
                            target.scrollIntoView({ behavior: 'smooth' });
                        }
                    }
                });
            });

            // Add hover effects for headquarters circles
            document.querySelectorAll('.headquarter-circle').forEach(circle => {
                circle.addEventListener('mouseenter', function() {
                    this.style.backgroundColor = '#e0e0e0';
                    this.style.borderColor = '#666';
                    this.style.transform = 'scale(1.05)';
                    this.style.transition = 'all 0.3s ease';
                });
                
                circle.addEventListener('mouseleave', function() {
                    this.style.backgroundColor = '#f8f8f8';
                    this.style.borderColor = '#999';
                    this.style.transform = 'scale(1)';
                });
            });
        });
    </script>
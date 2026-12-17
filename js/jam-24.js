const range=document.querySelector('#jam');
const schedule=['Menunggu jadwal pagi. Berkas sumber tetap tertutup.','Membaca salinan laporan yang sudah diizinkan.','Menyusun draf ringkasan untuk diperiksa tim.','Menunggu persetujuan manusia sebelum mengirim laporan.','Mengarsipkan hasil yang disetujui dan mencatat aktivitas.','Beristirahat sampai jadwal berikutnya.'];
function displayHour(){const hour=Number(range.value);document.querySelector('#kegiatan').textContent=String(hour).padStart(2,'0')+'.00 · '+schedule[Math.floor(hour/4)];}
range.oninput=displayHour;displayHour();

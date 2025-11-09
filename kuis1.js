// Class Utama: Karyawan
class Karyawan {
  constructor(nama, gaji) {
    this.nama = nama;
    this.gaji = gaji;
  }
  
  hitungBonus() {
    return 0;
  }
}

class KaryawanTetap extends Karyawan {
  hitungBonus() {
    return this.gaji * 0.1;
  }
}

class KaryawanKontrak extends Karyawan {
  hitungBonus() {
    return this.gaji * 0.05;
  }
}

const daftarKaryawanTetap = [
  new KaryawanTetap("Budi", 8000000),
  new KaryawanTetap("Khoirul", 7500000),
  new KaryawanTetap("Ikwan", 9000000),
];

const daftarKaryawanKontrak = [
  new KaryawanKontrak("Sita", 6000000),
  new KaryawanKontrak("Affrida", 5500000),
  new KaryawanKontrak("Salsa", 5000000),
  new KaryawanKontrak("Dini", 6500000),
];

const daftarKaryawan = [...daftarKaryawanTetap, ...daftarKaryawanKontrak];

let totalBonus = 0;
for (const karyawanBesertaGaji of daftarKaryawan) {
  totalBonus += karyawanBesertaGaji.hitungBonus();
}

console.log(`Total bonus yang harus dibayarkan: Rp${totalBonus}`);

console.log(`\nTotal Bonus Semua Karyawan: Rp ${totalBonus.toLocaleString()}`);
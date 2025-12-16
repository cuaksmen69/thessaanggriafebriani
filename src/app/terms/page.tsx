'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, ArrowLeft, CheckCircle, AlertTriangle, Scale, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link href="/">
          <Button variant="outline" className="mb-6 border-green-600 text-green-600 hover:bg-green-50">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kembali ke Beranda
          </Button>
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FileText className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Syarat dan Ketentuan
          </h1>
          <p className="text-xl text-gray-600">
            THESSA ANGGRIA FEBRIANI - Perjanjian Layanan
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8">
          {/* Introduction */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-green-800">
                <CheckCircle className="w-5 h-5 mr-2" />
                Pendahuluan
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                Selamat datang di THESSA ANGGRIA FEBRIANI. Syarat dan Ketentuan ini mengatur penggunaan 
                layanan kami, termasuk pembelian pakan ternak dan layanan terkait. Dengan menggunakan 
                layanan kami, Anda setuju untuk terikat oleh syarat dan ketentuan ini.
              </p>
              <p>
                Jika Anda tidak setuju dengan bagian mana pun dari syarat dan ketentuan ini, 
                harap jangan menggunakan layanan kami.
              </p>
            </CardContent>
          </Card>

          {/* Services */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-green-800">
                <ShoppingBag className="w-5 h-5 mr-2" />
                Layanan Kami
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <h3 className="font-semibold text-lg">Produk dan Layanan yang Tersedia:</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Pakan Ternak:</strong> Berbagai jenis pakan untuk ayam, sapi, kambing, dan ternak lainnya</li>
                <li><strong>Konsultasi Nutrisi:</strong> Layanan konsultasi untuk kebutuhan pakan ternak</li>
                <li><strong>Pengiriman:</strong> Layanan pengiriman produk ke lokasi pelanggan</li>
                <li><strong>Layanan Purna Jual:</strong> Dukungan teknis dan konsultasi setelah pembelian</li>
              </ul>
              
              <h3 className="font-semibold text-lg mt-6">Ketersediaan Produk:</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Ketersediaan produk dapat berubah sewaktu-waktu</li>
                <li>Harga dapat berubah tanpa pemberitahuan sebelumnya</li>
                <li>Kami berhak membatasi jumlah pembelian untuk produk tertentu</li>
              </ul>
            </CardContent>
          </Card>

          {/* Ordering */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-green-800">
                <CheckCircle className="w-5 h-5 mr-2" />
                Pemesanan dan Pembayaran
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <h3 className="font-semibold text-lg">Proses Pemesanan:</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Pemesanan dapat dilakukan melalui telepon, WhatsApp, atau langsung ke lokasi kami</li>
                <li>Pelanggan harus memberikan informasi yang lengkap dan akurat</li>
                <li>Konfirmasi pesanan akan dikirimkan setelah pemesanan diterima</li>
                <li>Pesanan akan diproses setelah pembayaran dikonfirmasi</li>
              </ul>
              
              <h3 className="font-semibold text-lg mt-6">Metode Pembayaran:</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Transfer Bank:</strong> Pembayaran melalui transfer ke rekening kami</li>
                <li><strong>Tunai:</strong> Pembayaran langsung di lokasi kami</li>
                <li><strong>Payment Gateway:</strong> Pembayaran online melalui platform pembayaran</li>
              </ul>
              
              <h3 className="font-semibold text-lg mt-6">Jadwal Pembayaran:</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Pembayaran harus dilakukan sebelum pengiriman produk</li>
                <li>Untuk pelanggan tetap, tersedia opsi pembayaran kredit dengan syarat dan ketentuan khusus</li>
                <li>Keterlambatan pembayaran dapat dikenakan denda</li>
              </ul>
            </CardContent>
          </Card>

          {/* Delivery */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-green-800">
                <ShoppingBag className="w-5 h-5 mr-2" />
                Pengiriman dan Logistik
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <h3 className="font-semibold text-lg">Layanan Pengiriman:</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Pengiriman tersedia untuk area Padang dan sekitarnya</li>
                <li>Biaya pengiriman disesuaikan dengan jarak dan berat produk</li>
                <li>Waktu pengiriman estimasi 1-3 hari kerja</li>
                <li>Pengiriman dilakukan pada jam kerja (08:00 - 17:00)</li>
              </ul>
              
              <h3 className="font-semibold text-lg mt-6">Resiko dan Tanggung Jawab:</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Resiko produk beralih kepada pembeli setelah pengiriman diterima</li>
                <li>Kami tidak bertanggung jawab atas keterlambatan karena force majeure</li>
                <li>Pembeli wajib memeriksa kondisi produk saat penerimaan</li>
              </ul>
            </CardContent>
          </Card>

          {/* Returns */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-green-800">
                <AlertTriangle className="w-5 h-5 mr-2" />
                Kebijakan Pengembalian
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <h3 className="font-semibold text-lg">Syarat Pengembalian:</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Produk dapat dikembalikan jika ada cacat produksi atau kerusakan saat pengiriman</li>
                <li>Pengembalian harus dilaporkan maksimal 24 jam setelah penerimaan</li>
                <li>Produk harus dalam kondisi asli dan belum digunakan</li>
                <li>Buk pembelian asli harus disertakan</li>
              </ul>
              
              <h3 className="font-semibold text-lg mt-6">Proses Pengembalian:</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Laporkan masalah kepada customer service kami</li>
                <li>Kami akan melakukan verifikasi dan inspeksi produk</li>
                <li>Pengembalian dana atau penggantian produk akan diproses dalam 3-5 hari kerja</li>
              </ul>
            </CardContent>
          </Card>

          {/* Intellectual Property */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-green-800">
                <Scale className="w-5 h-5 mr-2" />
                Hak Kekayaan Intelektual
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                Semua konten, merek dagang, logo, dan materi intelektual yang terdapat dalam website 
                dan layanan kami adalah milik THESSA ANGGRIA FEBRIANI atau pihak ketiga yang telah memberikan izin.
              </p>
              <p>
                Dilarang keras untuk:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Menggunakan merek dagang atau logo kami tanpa izin tertulis</li>
                <li>Menyalin, mendistribusikan, atau memodifikasi konten kami</li>
                <li>Menggunakan nama kami untuk kepentingan pribadi atau komersial</li>
              </ul>
            </CardContent>
          </Card>

          {/* Limitation of Liability */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-green-800">
                <AlertTriangle className="w-5 h-5 mr-2" />
                Pembatasan Tanggung Jawab
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <h3 className="font-semibold text-lg">Batas Tanggung Jawab:</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Kami tidak bertanggung jawab atas kerugian tidak langsung, insidental, atau konsekuensial</li>
                <li>Tanggung jawab maksimal kami adalah nilai pembelian produk</li>
                <li>Kami tidak menjamin ketersediaan produk setiap saat</li>
                <li>Kami tidak bertanggung jawab atas hasil penggunaan produk yang tidak sesuai anjuran</li>
              </ul>
            </CardContent>
          </Card>

          {/* Termination */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-green-800">
                <Scale className="w-5 h-5 mr-2" />
                Terminasi Layanan
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <h3 className="font-semibold text-lg">Penangguhan dan Terminasi:</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Kami berhak menangguhkan atau menghentikan layanan jika melanggar syarat dan ketentuan</li>
                <li>Pelanggaran berat dapat mengakibatkan terminasi permanen</li>
                <li>Kami berhak menghentikan layanan sewaktu-waktu dengan pemberitahuan</li>
                <li>Pelanggan dapat menghentikan penggunaan layanan kapan saja</li>
              </ul>
            </CardContent>
          </Card>

          {/* Governing Law */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-green-800">
                <Scale className="w-5 h-5 mr-2" />
                Hukum yang Berlaku
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                Syarat dan Ketentuan ini diatur oleh dan ditafsirkan sesuai dengan hukum Republik Indonesia. 
                Setiap sengketa yang timbul dari atau berhubungan dengan syarat dan ketentuan ini akan 
                diselesaikan melalui negosiasi yang baik terlebih dahulu.
              </p>
              <p>
                Jika negosiasi gagal, sengketa akan diselesaikan melalui pengadilan yang berwenang di Kota Padang, Provinsi Sumatera Barat.
              </p>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-green-800">
                <CheckCircle className="w-5 h-5 mr-2" />
                Hubungi Kami
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                Jika Anda memiliki pertanyaan tentang Syarat dan Ketentuan ini, silakan hubungi kami:
              </p>
              <div className="bg-green-50 p-4 rounded-lg">
                <p><strong>THESSA ANGGRIA FEBRIANI</strong></p>
                <p>Alamat: KP BARU NO 38, Lubuk Lintah, Kuranji, Padang</p>
                <p>Kode Pos: 25175</p>
                <p>Telepon: 0878-5534-0727</p>
                <p>Email: legal@thessaanggria.co.id</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-600">
          <p>
            Dengan menggunakan layanan kami, Anda mengakui telah membaca, memahami, dan menyetujui 
            Syarat dan Ketentuan ini.
          </p>
        </div>
      </div>
    </div>
  );
}
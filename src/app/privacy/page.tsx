'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, ArrowLeft, Lock, Eye, Database, UserCheck } from 'lucide-react';
import Link from 'next/link';

export default function PrivacyPolicy() {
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
            <Shield className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Kebijakan Privasi
          </h1>
          <p className="text-xl text-gray-600">
            THESSA ANGGRIA FEBRIANI - Perlindungan Data Pribadi Anda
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
                <UserCheck className="w-5 h-5 mr-2" />
                Pendahuluan
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                Selamat datang di THESSA ANGGRIA FEBRIANI. Kami sangat menghargai privasi Anda dan berkomitmen 
                untuk melindungi data pribadi yang Anda percayakan kepada kami. Kebijakan Privasi ini menjelaskan 
                bagaimana kami mengumpulkan, menggunakan, melindungi, dan membagikan informasi pribadi Anda 
                ketika Anda menggunakan layanan kami.
              </p>
              <p>
                Dengan menggunakan layanan kami, Anda menyetujui praktik yang dijelaskan dalam kebijakan ini.
              </p>
            </CardContent>
          </Card>

          {/* Data Collection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-green-800">
                <Database className="w-5 h-5 mr-2" />
                Pengumpulan Data
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <h3 className="font-semibold text-lg">Informasi yang Kami Kumpulkan:</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Data Identifikasi Pribadi:</strong> Nama lengkap, alamat email, nomor telepon, alamat pengiriman</li>
                <li><strong>Data Kontak:</strong> Informasi untuk komunikasi dan pengiriman produk</li>
                <li><strong>Data Transaksi:</strong> Riwayat pembelian, produk yang dipesan, metode pembayaran</li>
                <li><strong>Data Penggunaan:</strong> Informasi tentang bagaimana Anda menggunakan layanan kami</li>
                <li><strong>Data Teknis:</strong> Alamat IP, jenis browser, informasi perangkat</li>
              </ul>
              
              <h3 className="font-semibold text-lg mt-6">Cara Kami Mengumpulkan Data:</h3>
              <ul className="list-disc pl-6 space-y-2">
                <li>Formulir pendaftaran dan pemesanan online</li>
                <li>Komunikasi langsung (telepon, email, WhatsApp)</li>
                <li>Kunjungan ke website kami</li>
                <li>Transaksi pembelian produk</li>
              </ul>
            </CardContent>
          </Card>

          {/* Data Usage */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-green-800">
                <Eye className="w-5 h-5 mr-2" />
                Penggunaan Data
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>Kami menggunakan data pribadi Anda untuk:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Memproses Pesanan:</strong> Menangani pesanan dan pengiriman produk pakan ternak</li>
                <li><strong>Layanan Pelanggan:</strong> Memberikan dukungan dan menjawab pertanyaan Anda</li>
                <li><strong>Komunikasi:</strong> Mengirim informasi tentang produk, promosi, dan update layanan</li>
                <li><strong>Penyempurnaan Layanan:</strong> Menganalisis data untuk meningkatkan kualitas layanan</li>
                <li><strong>Keamanan:</strong> Melindungi dari penipuan dan aktivitas ilegal</li>
                <li><strong>Kepatuhan Hukum:</strong> Memenuhi kewajiban hukum dan peraturan yang berlaku</li>
              </ul>
            </CardContent>
          </Card>

          {/* Data Protection */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-green-800">
                <Lock className="w-5 h-5 mr-2" />
                Perlindungan Data
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                THESSA ANGGRIA FEBRIANI berkomitmen untuk melindungi data pribadi Anda dengan:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Enkripsi:</strong> Data sensitif dienkripsi menggunakan teknologi terkini</li>
                <li><strong>Akses Terbatas:</strong> Hanya personel yang berwenang yang dapat mengakses data</li>
                <li><strong>Keamanan Server:</strong> Server yang aman dengan firewall dan proteksi malware</li>
                <li><strong>Update Rutin:</strong> Sistem keamanan secara berkala diperbarui</li>
                <li><strong>Training Staff:</strong> Pelatihan reguler untuk staf tentang perlindungan data</li>
              </ul>
            </CardContent>
          </Card>

          {/* Data Sharing */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-green-800">
                <Database className="w-5 h-5 mr-2" />
                Pembagian Data
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                Kami tidak menjual, menyewakan, atau membagikan data pribadi Anda kepada pihak ketiga 
                untuk keperluan marketing. Data Anda hanya akan dibagikan dalam kondisi berikut:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Penyedia Layanan:</strong> Pihak ketiga yang membantu operasional (jasa pengiriman, payment gateway)</li>
                <li><strong>Kewajiban Hukum:</strong> Jika diwajibkan oleh hukum atau perintah resmi</li>
                <li><strong>Keamanan:</strong> Untuk melindungi hak, properti, atau keselamatan kami atau orang lain</li>
                <li><strong>Transfer Bisnis:</strong> Dalam kasus merger, akuisisi, atau penjualan aset</li>
              </ul>
            </CardContent>
          </Card>

          {/* User Rights */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-green-800">
                <UserCheck className="w-5 h-5 mr-2" />
                Hak Anda sebagai Pengguna
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>Sebagai pengguna, Anda memiliki hak untuk:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Mengakses Data:</strong> Meminta salinan data pribadi yang kami simpan</li>
                <li><strong>Mengoreksi Data:</strong> Memperbaiki data yang tidak akurat atau tidak lengkap</li>
                <li><strong>Menghapus Data:</strong> Meminta penghapusan data pribadi Anda</li>
                <li><strong>Membatasi Pengolahan:</strong> Membatasi cara kami menggunakan data Anda</li>
                <li><strong>Menarik Persetujuan:</strong> Menarik persetujuan yang telah diberikan</li>
                <li><strong>Mengelola Preferensi:</strong> Mengatur preferensi komunikasi dan marketing</li>
              </ul>
            </CardContent>
          </Card>

          {/* Contact */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-green-800">
                <Shield className="w-5 h-5 mr-2" />
                Hubungi Kami
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-gray-700">
              <p>
                Jika Anda memiliki pertanyaan tentang Kebijakan Privasi ini atau ingin menggunakan hak Anda, 
                silakan hubungi kami:
              </p>
              <div className="bg-green-50 p-4 rounded-lg">
                <p><strong>THESSA ANGGRIA FEBRIANI</strong></p>
                <p>Alamat: KP BARU NO 38, Lubuk Lintah, Kuranji, Padang</p>
                <p>Kode Pos: 25175</p>
                <p>Telepon: 0878-5534-0727</p>
<p>Email: privacy@thessaanggria.co.id</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-600">
          <p>
            Kebijakan Privasi ini dapat diperbarui dari waktu ke waktu. Kami akan memberitahukan 
            perubahan signifikan melalui website atau email Anda.
          </p>
        </div>
      </div>
    </div>
  );
}
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Truck, 
  Package, 
  Shield,
  CheckCircle,
  Star,
  Users,
  TrendingUp,
  Heart,
  Award
} from 'lucide-react';

export default function Home() {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <img src="/logo.svg" alt="THESSA ANGGRIA FEBRIANI Logo" className="w-10 h-10" />
                <span className="ml-3 text-xl font-bold text-gray-900">THESSA ANGGRIA FEBRIANI</span>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => setActiveSection('home')} className={`text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium transition-colors ${activeSection === 'home' ? 'text-green-600 border-b-2 border-green-600' : ''}`}>Beranda</button>
              <button onClick={() => setActiveSection('about')} className={`text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium transition-colors ${activeSection === 'about' ? 'text-green-600 border-b-2 border-green-600' : ''}`}>Tentang</button>
              <button onClick={() => setActiveSection('products')} className={`text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium transition-colors ${activeSection === 'products' ? 'text-green-600 border-b-2 border-green-600' : ''}`}>Produk</button>
              <button onClick={() => setActiveSection('contact')} className={`text-gray-700 hover:text-green-600 px-3 py-2 text-sm font-medium transition-colors ${activeSection === 'contact' ? 'text-green-600 border-b-2 border-green-600' : ''}`}>Kontak</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <Badge className="mb-4 bg-green-100 text-green-800 hover:bg-green-200">
              <Award className="w-4 h-4 mr-2" />
              Terpercaya Sejak 2024
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">
                THESSA ANGGRIA FEBRIANI
              </span>
            </h1>
            <h2 className="text-2xl md:text-3xl text-gray-700 mb-8">
              Supplier Pakan Ternak Terpercaya di Padang
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Menyediakan pakan ternak berkualitas tinggi untuk mendukung pertumbuhan dan kesehatan ternak Anda. 
              Harga kompetitif, kualitas terjamin, dan pengiriman tepat waktu.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-3" asChild>
                <a href="tel:087855340727">
                  <Phone className="w-5 h-5 mr-2" />
                  Hubungi Kami
                </a>
              </Button>
              <Button size="lg" className="bg-green-500 hover:bg-green-600 text-white px-8 py-3" asChild>
                <a href="https://wa.me/6287855340727" target="_blank" rel="noopener noreferrer">
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  WhatsApp
                </a>
              </Button>
              <Button size="lg" variant="outline" className="border-green-600 text-green-600 hover:bg-green-50 px-8 py-3">
                <Package className="w-5 h-5 mr-2" />
                Lihat Produk
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Mengapa Memilih Kami?</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Kami berkomitmen untuk memberikan produk dan layanan terbaik untuk kebutuhan ternak Anda
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-green-200 hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle className="text-green-800">Pengiriman Cepat</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-gray-600">
                  Pengiriman tepat waktu ke seluruh area Padang dan sekitarnya dengan armada terpercaya
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-green-200 hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle className="text-green-800">Kualitas Terjamin</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-gray-600">
                  Produk pakan ternak berkualitas tinggi dengan standar nutrisi yang teruji
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-green-200 hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle className="text-green-800">Layanan Pelanggan</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-gray-600">
                  Tim profesional siap membantu dan memberikan konsultasi untuk kebutuhan ternak Anda
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Produk Unggulan</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Berbagai jenis pakan ternak berkualitas untuk mendukung produktivitas peternakan Anda
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Pakan Ayam Pedaging', desc: 'Nutrisi lengkap untuk pertumbuhan optimal', icon: '🐔' },
              { name: 'Pakan Ayam Petelur', desc: 'Meningkatkan produksi telur berkualitas', icon: '🥚' },
              { name: 'Pakan Sapi', desc: 'Untuk pertumbuhan dan kesehatan sapi', icon: '🐄' },
              { name: 'Pakan Kambing', desc: 'Nutrisi seimbang untuk kambing dan domba', icon: '🐑' }
            ].map((product, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader className="text-center">
                  <div className="text-4xl mb-2">{product.icon}</div>
                  <CardTitle className="text-lg">{product.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-sm">
                    {product.desc}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 px-4 bg-green-600">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="text-white">
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-green-100">Pelanggan Puas</div>
            </div>
            <div className="text-white">
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-green-100">Jenis Produk</div>
            </div>
            <div className="text-white">
              <div className="text-4xl font-bold mb-2">5+</div>
              <div className="text-green-100">Tahun Pengalaman</div>
            </div>
            <div className="text-white">
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-green-100">Layanan Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Hubungi Kami</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Siap melayani kebutuhan pakan ternak Anda dengan sepenuh hati
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-green-800">Informasi Kontak</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-green-600" />
                    <span className="text-gray-700">
                      KP BARU NO 38, Lubuk Lintah, Kuranji, Padang
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-green-600" />
                    <span className="text-gray-700">0878-5534-0727</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-green-600" />
                    <span className="text-gray-700">info@thessaanggria.co.id</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-green-600" />
                    <span className="text-gray-700">Senin - Sabtu: 08:00 - 17:00</span>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-green-800">Kirim Pesan</CardTitle>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <input
                      type="text"
                      placeholder="Nama Lengkap"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                    <textarea
                      placeholder="Pesan Anda"
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    ></textarea>
                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                      Kirim Pesan
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <img src="/logo.svg" alt="THESSA ANGGRIA FEBRIANI Logo" className="w-10 h-10" />
                <span className="ml-3 text-xl font-bold">THESSA ANGGRIA FEBRIANI</span>
              </div>
              <p className="text-gray-400">
                Supplier pakan ternak terpercaya di Padang, menyediakan produk berkualitas tinggi untuk kesuksesan peternakan Anda.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Pakan Ayam</li>
                <li>Pakan Sapi</li>
                <li>Pakan Kambing</li>
                <li>Konsultasi Nutrisi</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Informasi</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="/terms" className="hover:text-white transition-colors">Terms & Conditions</a></li>
                <li>Kebijakan Pengembalian</li>
                <li>Metode Pembayaran</li>
              </ul>
            </div>
          </div>
          <Separator className="my-8 bg-gray-800" />
          <div className="text-center text-gray-400">
            <p>&copy; 2024 THESSA ANGGRIA FEBRIANI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const companyData = {
      name: "THESSA ANGGRIA FEBRIANI",
      businessType: "Perdagangan Eceran Pakan Ternak",
      address: "KP BARU NO 38, Desa/Kelurahan Lubuk Lintah, Kec. Kuranji, Kota Padang, Provinsi Sumatera Barat",
      postalCode: "25175",
      phone: "087855340727",
      email: "info@thessaanggria.co.id",
      website: "www.thessaanggria.co.id",
      
      // Business hours
      businessHours: {
        monday: { open: "08:00", close: "17:00" },
        tuesday: { open: "08:00", close: "17:00" },
        wednesday: { open: "08:00", close: "17:00" },
        thursday: { open: "08:00", close: "17:00" },
        friday: { open: "08:00", close: "17:00" },
        saturday: { open: "08:00", close: "15:00" },
        sunday: { open: "closed", close: "closed" }
      },
      
      // Products offered
      products: [
        {
          id: 1,
          name: "Pakan Ayam Pedaging",
          category: "Ayam",
          description: "Nutrisi lengkap untuk pertumbuhan optimal ayam pedaging",
          icon: "🐔"
        },
        {
          id: 2,
          name: "Pakan Ayam Petelur",
          category: "Ayam",
          description: "Meningkatkan produksi telur berkualitas tinggi",
          icon: "🥚"
        },
        {
          id: 3,
          name: "Pakan Sapi",
          category: "Sapi",
          description: "Untuk pertumbuhan dan kesehatan sapi potong dan perah",
          icon: "🐄"
        },
        {
          id: 4,
          name: "Pakan Kambing",
          category: "Kambing",
          description: "Nutrisi seimbang untuk kambing dan domba",
          icon: "🐑"
        },
        {
          id: 5,
          name: "Pakan Babi",
          category: "Babi",
          description: "Formula khusus untuk pertumbuhan babi yang optimal",
          icon: "🐷"
        },
        {
          id: 6,
          name: "Pakan Ikan",
          category: "Ikan",
          description: "Pakan lengkap untuk budidaya ikan air tawar",
          icon: "🐟"
        }
      ],
      
      // Services
      services: [
        {
          id: 1,
          name: "Konsultasi Nutrisi",
          description: "Layanan konsultasi gratis untuk kebutuhan pakan ternak Anda",
          icon: "💡"
        },
        {
          id: 2,
          name: "Pengiriman Antar",
          description: "Pengiriman cepat ke seluruh area Padang dan sekitarnya",
          icon: "🚚"
        },
        {
          id: 3,
          name: "Pemesanan Online",
          description: "Kemudahan pemesanan melalui WhatsApp dan telepon",
          icon: "📱"
        },
        {
          id: 4,
          name: "Garansi Kualitas",
          description: "Jaminan kualitas produk terbaik dengan harga kompetitif",
          icon: "✅"
        }
      ],
      
      // Statistics
      statistics: {
        customers: "500+",
        products: "50+",
        experience: "5+",
        support: "24/7"
      },
      
      // Social media
      socialMedia: {
        facebook: "https://facebook.com/thessaanggriafebriani",
        instagram: "https://instagram.com/thessaanggriafebriani",
        whatsapp: "https://wa.me/6287855340727"
      },
      
      // SEO metadata
      seo: {
        title: "THESSA ANGGRIA FEBRIANI - Supplier Pakan Ternak Terpercaya di Padang",
        description: "Supplier pakan ternak berkualitas tinggi di Padang. Menyediakan pakan ayam, sapi, kambing, dan lainnya dengan harga kompetitif dan pengiriman cepat.",
        keywords: "pakan ternak, supplier pakan, pakan ayam, pakan sapi, Padang, Sumatera Barat, THESSA ANGGRIA FEBRIANI"
      }
    };

    return NextResponse.json({
      success: true,
      data: companyData,
      message: "Company data retrieved successfully"
    });

  } catch (error) {
    console.error('Error fetching company data:', error);
    return NextResponse.json(
      { 
        success: false, 
        message: "Failed to retrieve company data" 
      },
      { status: 500 }
    );
  }
}
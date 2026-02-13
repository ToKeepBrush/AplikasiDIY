require("dotenv").config();
const mongoose = require("mongoose");
const Tutorial = require("./models/Tutorial");

const tutorials = [
    {
        title: "Membuat Rak Buku Minimalis",
        category: "Kayu",
        difficulty: "Medium",
        duration: "45 menit",
        description: "Panduan lengkap membuat rak buku dinding minimalis yang kuat dan estetis menggunakan kayu pinus.",
        thumbnail: "https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&q=80&w=600",
        materials: ["Papan kayu pinus (2cm tebal)", "Amplas (grid 120 & 240)", "Paku tembak / Sekrup", "Lem kayu", "Cat vernis water-based"],
        steps: [
            { title: "Persiapan & Pengukuran", description: "Ukur papan kayu sesuai desain: 2 potong 60cm (atas/bawah) dan 2 potong 30cm (samping)." },
            { title: "Pemotongan", description: "Potong kayu menggunakan gergaji tangan atau circular saw. Pastikan potongan lurus." },
            { title: "Pengamplasan", description: "Haluskan semua permukaan kayu dengan amplas kasar (120) lalu halus (240)." },
            { title: "Perakitan", description: "Satukan potongan membentuk kotak. Gunakan lem kayu disetiap sambungan, lalu perkuat dengan paku/sekrup." },
            { title: "Finishing", description: "Lapisi dengan vernis biarkan kering selama 2 jam, lalu lapisi ulang untuk hasil maksimal." }
        ],
        safetyTips: ["Gunakan masker saat mengamplas", "Hati-hati saat menggunakan gergaji tajam", "Pastikan ventilasi ruangan cukup saat mengecat"]
    },
    {
        title: "Memperbaiki Kran Bocor",
        category: "Pipa",
        difficulty: "Easy",
        duration: "20 menit",
        description: "Cara mudah dan cepat memperbaiki kran air yang menetes terus menerus tanpa perlu memanggil tukang.",
        thumbnail: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&q=80&w=600",
        materials: ["Kunci inggris", "Obeng plus & minus", "Seal tape", "Karet seal pengganti"],
        steps: [
            { title: "Matikan Air", description: "Tutup sumber air utama sebelum memulai." },
            { title: "Buka Kepala Kran", description: "Lepaskan penutup baut, lalu putar baut pembuka dengan obeng." },
            { title: "Ganti Seal", description: "Ambil karet seal lama yang sudah aus, ganti dengan yang baru." },
            { title: "Pasang Kembali", description: "Rakit kembali kran dengan urutan terbalik." }
        ],
        safetyTips: ["Pastikan lantai tidak licin", "Hati-hati saat menggunakan kunci inggris"]
    },
    {
        title: "Ganti Stop Kontak Listrik",
        category: "Listrik",
        difficulty: "Medium",
        duration: "30 menit",
        description: "Tutorial aman mengganti stop kontak dinding yang rusak atau hangus.",
        thumbnail: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=600",
        materials: ["Stop kontak baru", "Obeng", "Tespen", "Isolasi listrik"],
        steps: [
            { title: "Matikan MCB", description: "Wajib matikan aliran listrik dari MCB utama." },
            { title: "Cek Arus", description: "Gunakan tespen untuk memastikan tidak ada aliran listrik." },
            { title: "Lepas Stop Kontak Lama", description: "Buka baut, lepaskan kabel (Fasa, Netral, Ground)." },
            { title: "Pasang yang Baru", description: "Pasang kabel ke terminal yang sesuai. Jangan sampai kendor." }
        ],
        safetyTips: ["Wajib matikan MCB", "Gunakan alas kaki karet"]
    },
    {
        title: "Cat Dinding Motif Geometris",
        category: "Cat",
        difficulty: "Hard",
        duration: "4 jam",
        description: "Teknik mengecat dinding kamar dengan motif geometris yang modern dan unik.",
        thumbnail: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=600",
        materials: ["Cat tembok (2 warna)", "Lakban kertas", "Kuas & Rol", "Koran bekas"],
        steps: [
            { title: "Dasaran", description: "Cat seluruh tembok dengan warna dasar (biasanya putih)." },
            { title: "Pola Lakban", description: "Tempel lakban membentuk pola segitiga/geometris sesuai selera." },
            { title: "Pewarnaan", description: "Cat bagian dalam pola dengan warna kedua." },
            { title: "Finishing", description: "Lepas lakban saat cat setengah kering agar rapi." }
        ],
        safetyTips: ["Buka jendela untuk sirkulasi udara", "Gunakan kacamata pelindung"]
    },
    {
        title: "Service Kipas Angin Macet",
        category: "Listrik",
        difficulty: "Easy",
        duration: "40 menit",
        description: "Solusi kipas angin yang putarannya lambat atau macet karena debu menumpuk.",
        thumbnail: "https://images.unsplash.com/photo-1574670079633-8706d9a0d84d?auto=format&fit=crop&q=80&w=600",
        materials: ["Obeng", "Kuas pembersih", "Minyak pelumas (oli jahit)", "Lap kain"],
        steps: [
            { title: "Bongkar Kipas", description: "Buka jaring pelindung dan baling-baling." },
            { title: "Bersihkan Debu", description: "Bersihkan semua bagian dari debu tebal." },
            { title: "Pelumasan", description: "Teteskan minyak pada as (poros) motor kipas." },
            { title: "Rakit Ulang", description: "Pasang kembali semua komponen." }
        ],
        safetyTips: ["Cabut kabel dari stop kontak", "Jauhkan air dari mesin"]
    },
    {
        title: "Membuat Pot Bunga Semen",
        category: "Semen",
        difficulty: "Medium",
        duration: "24 jam",
        description: "Kreasi pot bunga estetik dari adukan semen bekas, kokoh dan tahan lama.",
        thumbnail: "https://images.unsplash.com/photo-1463936575829-25148e1db1b8?auto=format&fit=crop&q=80&w=600",
        materials: ["Semen", "Pasir", "Wadah cetakan (besar & kecil)", "Minyak goreng (pelumas)", "Amplas"],
        steps: [
            { title: "Adonan", description: "Campur semen dan pasir (perbandingan 1:2) dengan air secukupnya." },
            { title: "Cetakan", description: "Olesi cetakan dengan minyak. Tuang adonan ke cetakan besar." },
            { title: "Pembentukan", description: "Tekan cetakan kecil di tengah adonan untuk lubang pot." },
            { title: "Pengeringan", description: "Diamkan 24 jam hingga keras, lalu lepas cetakan dan amplas." }
        ],
        safetyTips: ["Gunakan sarung tangan karet (semen panas)", "Jangan hirup debu semen"]
    }
];

const seed = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB Connected");

        await Tutorial.deleteMany({});
        console.log("Existing tutorials cleared");

        const result = await Tutorial.insertMany(tutorials);
        console.log(`${result.length} tutorials seeded successfully`);

        await mongoose.connection.close();
        console.log("Connection closed");
        process.exit(0);
    } catch (err) {
        console.error("Seed error:", err.message);
        process.exit(1);
    }
};

seed();

export const generateMockWeeklyData = () => {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    return days.map(day => ({
        name: day,
        circadian: Math.floor(Math.random() * (95 - 60) + 60),
        dopamine: Math.floor(Math.random() * (90 - 50) + 50),
        stress: Math.floor(Math.random() * (85 - 40) + 40),
        recovery: Math.floor(Math.random() * (90 - 55) + 55),
    }));
};

export const MOCK_INTERVENTIONS = [
    {
        id: "dopamine-cooldown",
        title: "Dopamine Cooldown Protocol",
        duration: "3 Menit",
        type: "Digital Wellness",
        desc: "Menjauh sejenak dari layar untuk menetralkan sistem reward otak.",
        instruction: "Matikan semua layar. Tutup mata. Fokus pada sensasi telapak tangan selama 3 menit tanpa gangguan."
    },
    {
        id: "box-breathing",
        title: "Latihan Pernapasan Kotak (4-4-4-4)",
        duration: "2 Menit",
        type: "Stress Recovery",
        desc: "Teknik pernapasan untuk menenangkan sistem saraf simpatik.",
        instruction: "Tarik napas 4 detik, tahan 4 detik, buang napas 4 detik, tahan 4 detik. Ulangi 4 siklus."
    },
    {
        id: "social-recovery",
        title: "Social Recovery Routine",
        duration: "5 Menit",
        type: "Social Energy",
        desc: "Memulihkan energi sosial setelah interaksi intens.",
        instruction: "Cari tempat sunyi. Lakukan peregangan leher dan bahu. Hindari cek notifikasi ponsel."
    },
    {
        id: "circadian-sunlight",
        title: "Sinar Matahari Pagi",
        duration: "10 Menit",
        type: "Circadian",
        desc: "Sinkronisasi jam biologis dengan cahaya alami.",
        instruction: "Berdiri di luar ruangan atau dekat jendela terbuka. Biarkan cahaya masuk ke mata (tanpa melihat matahari langsung)."
    }
];

export const MOCK_USER_STATS = {
    baseline: {
        circadian: 78,
        dopamine: 62,
        stress: 45,
        recovery: 70
    }
};

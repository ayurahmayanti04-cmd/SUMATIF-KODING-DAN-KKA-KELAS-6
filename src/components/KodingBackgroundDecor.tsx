import React from 'react';

/**
 * Dekorasi Latar Belakang Tematik Koding & KKA (Kecerdasan Artifisial)
 * Menampilkan ornamen blok pemrograman visual, simpul jaringan AI, dan alur flowchart berwarna
 * secara non-interaktif di tepi layar agar konten ujian tetap bersih dan mudah dibaca.
 */
export const KodingBackgroundDecor: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    >
      {/* Kiri Atas: Ornamen Blok Koding Berwarna (gaya Scratch) */}
      <svg
        className="hidden sm:block absolute -left-8 top-24 w-64 h-64 opacity-70"
        viewBox="0 0 240 240"
        fill="none"
      >
        {/* Blok Kontrol Kuning/Oranye */}
        <path
          d="M24 36 H60 L66 42 H86 L92 36 H188 C194 36 198 40 198 46 V70 C198 76 194 80 188 80 H92 L86 86 H66 L60 80 H24 C18 80 14 76 14 70 V46 C14 40 18 36 24 36 Z"
          fill="#F59E0B"
          fillOpacity="0.22"
          stroke="#D97706"
          strokeOpacity="0.35"
          strokeWidth="2"
        />
        {/* Blok Gerak Biru */}
        <path
          d="M40 92 H74 L80 98 H100 L106 92 H212 C218 92 222 96 222 102 V126 C222 132 218 136 212 136 H106 L100 142 H80 L74 136 H40 C34 136 30 132 30 126 V102 C30 96 34 92 40 92 Z"
          fill="#3B82F6"
          fillOpacity="0.22"
          stroke="#2563EB"
          strokeOpacity="0.35"
          strokeWidth="2"
        />
        {/* Blok Operator Hijau */}
        <polygon
          points="56,172 78,152 178,152 200,172 178,192 78,192"
          fill="#10B981"
          fillOpacity="0.22"
          stroke="#059669"
          strokeOpacity="0.35"
          strokeWidth="2"
        />
        <circle cx="88" cy="172" r="7" fill="#10B981" fillOpacity="0.35" />
        <circle cx="168" cy="172" r="7" fill="#10B981" fillOpacity="0.35" />
      </svg>

      {/* Kanan Atas: Jaringan Simpul AI & Sirkuit */}
      <svg
        className="hidden sm:block absolute -right-6 top-20 w-72 h-72 opacity-75"
        viewBox="0 0 260 260"
        fill="none"
      >
        <path
          d="M50 70 L130 45 L210 90 M50 70 L125 130 L210 90 M125 130 L65 190 M125 130 L205 185 M130 45 L125 130"
          stroke="#6366F1"
          strokeOpacity="0.28"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="50" cy="70" r="11" fill="#38BDF8" fillOpacity="0.32" stroke="#0284C7" strokeOpacity="0.4" strokeWidth="2" />
        <circle cx="130" cy="45" r="13" fill="#A855F7" fillOpacity="0.28" stroke="#7E22CE" strokeOpacity="0.4" strokeWidth="2" />
        <circle cx="210" cy="90" r="10" fill="#10B981" fillOpacity="0.32" stroke="#059669" strokeOpacity="0.4" strokeWidth="2" />
        <circle cx="125" cy="130" r="18" fill="#6366F1" fillOpacity="0.26" stroke="#4F46E5" strokeOpacity="0.42" strokeWidth="2.5" />
        <circle cx="65" cy="190" r="10" fill="#F59E0B" fillOpacity="0.32" stroke="#D97706" strokeOpacity="0.4" strokeWidth="2" />
        <circle cx="205" cy="185" r="12" fill="#EC4899" fillOpacity="0.26" stroke="#DB2777" strokeOpacity="0.4" strokeWidth="2" />
      </svg>

      {/* Kiri Bawah: Simbol Flowchart & Kurung Kode */}
      <svg
        className="hidden md:block absolute left-4 bottom-12 w-60 h-60 opacity-70"
        viewBox="0 0 220 220"
        fill="none"
      >
        {/* Oval Start */}
        <rect x="45" y="20" width="90" height="32" rx="16" fill="#10B981" fillOpacity="0.22" stroke="#059669" strokeOpacity="0.35" strokeWidth="2" />
        <line x1="90" y1="52" x2="90" y2="74" stroke="#475569" strokeOpacity="0.3" strokeWidth="2" />
        {/* Diamond Decision */}
        <polygon points="90,74 138,108 90,142 42,108" fill="#F59E0B" fillOpacity="0.22" stroke="#D97706" strokeOpacity="0.38" strokeWidth="2" />
        {/* Connector */}
        <path d="M138 108 H172 V155" stroke="#475569" strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round" />
        <rect x="136" y="155" width="68" height="34" rx="8" fill="#3B82F6" fillOpacity="0.22" stroke="#2563EB" strokeOpacity="0.35" strokeWidth="2" />
      </svg>

      {/* Kanan Bawah: Ikon Robot Ceria & Jalur Sirkuit */}
      <svg
        className="hidden md:block absolute right-6 bottom-10 w-64 h-64 opacity-70"
        viewBox="0 0 240 240"
        fill="none"
      >
        {/* Jalur Sirkuit */}
        <path
          d="M24 180 H72 L96 156 H140 M180 48 V92 L156 116"
          stroke="#0EA5E9"
          strokeOpacity="0.28"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="24" cy="180" r="6" fill="#0EA5E9" fillOpacity="0.38" />
        <circle cx="180" cy="48" r="6" fill="#8B5CF6" fillOpacity="0.38" />
        {/* Siluet Kepala Robot Ramah Anak */}
        <line x1="145" y1="88" x2="145" y2="106" stroke="#6366F1" strokeOpacity="0.4" strokeWidth="3" strokeLinecap="round" />
        <circle cx="145" cy="84" r="6" fill="#F59E0B" fillOpacity="0.45" />
        <rect x="100" y="106" width="90" height="72" rx="18" fill="#38BDF8" fillOpacity="0.2" stroke="#0284C7" strokeOpacity="0.38" strokeWidth="2.5" />
        <rect x="114" y="124" width="62" height="34" rx="10" fill="#FFFFFF" fillOpacity="0.55" stroke="#6366F1" strokeOpacity="0.3" strokeWidth="1.5" />
        <circle cx="132" cy="141" r="6" fill="#4F46E5" fillOpacity="0.45" />
        <circle cx="158" cy="141" r="6" fill="#4F46E5" fillOpacity="0.45" />
      </svg>
    </div>
  );
};

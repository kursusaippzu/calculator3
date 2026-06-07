/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BookOpen, GraduationCap, Compass, Landmark, HelpCircle, Award } from 'lucide-react';

interface GuideItem {
  id: string;
  term: string;
  title: string;
  category: string;
  equivalent: string;
  explanation: string;
  historyText: string;
}

const HERITAGE_ITEMS: GuideItem[] = [
  {
    id: 'relung',
    term: 'Relung',
    title: 'Sukatan Keluasan Tanah Sawah Utama',
    category: 'Keluasan (Area)',
    equivalent: '30,976 Kaki Persegi (Utara) / 69,696 Kaki Persegi (Orlong Pulau Pinang)',
    explanation: 'Unit tradisional keluasan tanah bendang yang sangat sinonim dengan negeri-negeri Jelapang Padi seperti Kedah, Perlis dan Pulau Pinang.',
    historyText: 'Asal-usul unit Relung bersandar pada aktiviti pertanian sawah bendang zaman dahulu. Ia menandakan purata luas sawah yang boleh dibelah dan dibajak oleh sepasang kerbau jantan yang sihat dalam gandingan alat bajak dalam tempoh satu hari suntuk kerja bendang.'
  },
  {
    id: 'jemba',
    term: 'Jemba',
    title: 'Pembahagi Unit Sawah Lebih Kecil',
    category: 'Panjang & Keluasan',
    equivalent: '8 Kaki × 8 Kaki = 64 Kaki² (Kedah) / 12 Kaki × 12 Kaki = 144 Kaki² (Selatan)',
    explanation: 'Satu Jemba luas ditarik daripada jemba panjang segi empat sama. Merupakan unit asas pembahagian lot sempadan pemilikan tanah keluarga atau suku kaum.',
    historyText: 'Bagi jemba panjang, ia ditarik dengan sebatang buluh atau galah kayu panjang penanda bendang. Sawah Melayu lama dipecahkan menjadi beratus lot kecil jemba bagi memudahkan pengiraan upah menuai padi serta menetapkan giliran aliran air alur parit pesawahan.'
  },
  {
    id: 'depa',
    term: 'Depa / Fathom',
    title: 'Bukaan Mendepangkan Kedua Belah Tangan',
    category: 'Panjang (Length)',
    equivalent: 'Kira-kira 6 Kaki (1.83 Meter)',
    explanation: 'Salah satu ukuran panjang yang paling asas dalam sistem tradisi Melayu lama, setara dengan fathom kelautan Barat.',
    historyText: 'Depa diukur dengan mendepangkan bukaan luas kedua-dua belah tangan lelaki dewasa secara mendatar, bermula dari hujung jari tengah sebelah kanan melintasi dada sehingga hujung jari tengah sebelah kiri.'
  },
  {
    id: 'hasta',
    term: 'Hasta / Cubit',
    title: 'Ukuran Panjang Siku ke Jari',
    category: 'Panjang (Length)',
    equivalent: 'Kira-kira 1.5 Kaki (45 Centimeter)',
    explanation: 'Unit separuh daripada depa, sering diguna pakai dalam pertukangan kayu, jahitan baju melayu, dan penentuan sempadan kecil.',
    historyText: 'Hasta ditakrifkan sebagai jarak dari lekuk siku tangan manusia sehinggalah ke hujung jari tengah yang dilunjuarkan lurus. Unit ini sangat purba dan turut berkongsi pengaruh dengan tamadun Cubit Mesir Lama dan India.'
  },
  {
    id: 'gantang',
    term: 'Gantang / Dry Gallon',
    title: 'Sukatan Isi Padu Bekas Silinder Beras',
    category: 'Isi Padu Kering (Volume)',
    equivalent: 'Tepat 4.546 Liter (Menyamai 1 Gelen Imperial UK)',
    explanation: 'Unit asas sukatan zakat fitrah dan timbangan hasil ruji bendang di Tanah Melayu.',
    historyText: 'Asalnya gantang diukur menggunakan sebuah bekas buluh bulat besar atau tempurung kayu acuan muatan padi pasaran istana. Semasa era penjajahan British, bagi menyelaraskan pasaran eksport Tanah Melayu, unit Gantang diselaraskan secara undang-undang menyamai isipadu tetap 1 Gelen Imperial British.'
  },
  {
    id: 'cupak',
    term: 'Cupak',
    title: 'Suku Bahagian daripada Gantang',
    category: 'Isi Padu Kering (Volume)',
    equivalent: 'Kira-kira 1.136 Liter',
    explanation: 'Unit sukatan harian dapur rumah tangga untuk memasak nasi berkeluarga.',
    historyText: 'Kata usul cupak berasal daripada tempurung kelapa separuh bulat bersaiz sederhana yang diisi penuh membukit ditarah rata. "Secupak tidak boleh jadi segantang" merupakan peribahasa tersohor Melayu yang merujuk kepada takdir asal-usul seseorang yang tetap.'
  },
  {
    id: 'tahil_kati',
    term: 'Tahil & Kati',
    title: 'Sukatan Berat Barangan dan Dagangan Port',
    category: 'Berat (Weight)',
    equivalent: '1 Tahil ≈ 37.8g | 1 Kati ≈ 604.8g (16 Tahil)',
    explanation: 'Sistem timbangan timah, rempah ratus, sutera, emas dan sayur di pasar pelabuhan lurus Malaysia.',
    historyText: 'Sistem timbangan Kati dan Tahil mula diasimilasikan dengan gah semasa kemuncak Empayar Kesultanan Melayu Melaka hasil urusan niaga erat dengan empayar dinasti Cina. 100 Kati membentuk 1 Pikul (sukatan muatan maksimum beban kandar satu bahu).'
  }
];

export default function HeritageGuide() {
  const [activeItem, setActiveItem] = useState<string>('relung');

  const currentItem = HERITAGE_ITEMS.find(item => item.id === activeItem) || HERITAGE_ITEMS[0];

  return (
    <div id="heritage-interactive-section" className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
      
      {/* Section Header */}
      <div id="heritage-guide-header" className="flex flex-col md:flex-row md:items-center justify-between pb-5 border-b border-slate-150 dark:border-slate-850 gap-4 mb-6">
        <div className="space-y-1">
          <h3 id="heritage-title-h3" className="font-display font-extrabold text-xl text-slate-800 dark:text-white tracking-tight flex items-center gap-2">
            <GraduationCap className="text-emerald-600 dark:text-emerald-400" />
            Panduan & Sejarah Sukatan Tradisional
          </h3>
          <p id="heritage-p" className="text-xs text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
            Kenali asal-usul, takrifan mendalam dan warisan budaya di sebalik unit ukuran masyarakat Melayu lama sebelum pengenalan sistem metrik moden.
          </p>
        </div>
        
        <div id="badge-heritage" className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-800 dark:text-emerald-400 rounded-full text-xs font-semibold shrink-0">
          <Award size={14} />
          <span>Khazanah Warisan Malaysia</span>
        </div>
      </div>

      <div id="heritage-guide-layout" className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Left Side: Navigation list */}
        <div id="heritage-nav-list" className="md:col-span-4 space-y-2 max-h-[360px] overflow-y-auto pr-2">
          {HERITAGE_ITEMS.map((item) => {
            const isActive = item.id === activeItem;
            return (
              <button
                id={`btn-heritage-nav-${item.id}`}
                key={item.id}
                onClick={() => setActiveItem(item.id)}
                className={`w-full text-left px-4 py-3 rounded-xl border transition-all flex justify-between items-center cursor-pointer ${
                  isActive
                    ? 'border-emerald-600 bg-emerald-50/25 text-slate-900 dark:border-emerald-500/30 dark:bg-emerald-950/20 dark:text-white'
                    : 'border-slate-100 hover:border-slate-200 bg-slate-50/30 text-slate-600 hover:text-slate-900 dark:border-slate-850/60 dark:bg-slate-950/20 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                <div className="truncate space-y-0.5">
                  <div className="font-display font-bold text-sm tracking-tight">{item.term}</div>
                  <div className="text-[10px] text-slate-450 dark:text-slate-550 font-sans">{item.category}</div>
                </div>
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Right Side: Showcase Content details */}
        <div id="heritage-showcase-panel" className="md:col-span-8 bg-slate-50 dark:bg-slate-950/40 border border-slate-150 dark:border-slate-850 rounded-2xl p-6 flex flex-col justify-between">
          <div className="space-y-4">
            
            {/* Header Badge */}
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold font-mono px-2.5 py-1 bg-slate-200 dark:bg-slate-850 text-slate-600 dark:text-slate-350 rounded-md">
                KATEGORI: {currentItem.category.toUpperCase()}
              </span>
              <Compass size={16} className="text-emerald-500/60" />
            </div>

            {/* Display Term */}
            <div className="space-y-1">
              <h4 id="heritage-term-h4" className="text-3xl font-display font-black text-slate-800 dark:text-white tracking-tight flex items-baseline gap-2">
                {currentItem.term}
                <span className="text-xs font-sans font-medium text-slate-400 dark:text-slate-500">
                  {currentItem.title}
                </span>
              </h4>
              
              <div className="flex items-start gap-1.5 pt-1">
                <Landmark size={14} className="text-slate-400 shrink-0 mt-0.5" />
                <div className="text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-450 leading-relaxed block">
                  Persamaan Nilai Moden: <span className="font-bold">{currentItem.equivalent}</span>
                </div>
              </div>
            </div>

            {/* Detailed Explanation */}
            <div className="space-y-4 pt-2 border-t border-dashed border-slate-200 dark:border-slate-850">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-sans">Takrifan Ringkas</span>
                <p className="text-xs text-slate-650 dark:text-slate-300 leading-relaxed font-sans">
                  {currentItem.explanation}
                </p>
              </div>

              <div className="space-y-1.5 p-3.5 bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-850 rounded-xl">
                <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-widest block flex items-center gap-1 font-display">
                  <BookOpen size={12} /> Sejarah Tradisi & Etimologi
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed italic font-serif">
                  "{currentItem.historyText}"
                </p>
              </div>
            </div>

          </div>

          {/* Cultural Proverb footnote */}
          <div className="pt-4 mt-4 border-t border-slate-150 dark:border-slate-850 flex items-center gap-2 text-[10px] text-slate-400 block font-mono">
            <HelpCircle size={12} className="text-emerald-500/70" />
            <span>Tahukah Anda? Banyak simpulan bahasa Melayu seperti "Secupak tidak boleh jadi segantang" diilhamkan daripada keadilan sistem timbangan ini.</span>
          </div>

        </div>

      </div>

    </div>
  );
}

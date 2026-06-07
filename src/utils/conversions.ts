/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UnitCategory, UnitCategoryData, TraditionalUnit } from '../types';

export const TRADITIONAL_UNIT_DATA: Record<UnitCategory, UnitCategoryData> = {
  luas: {
    category: 'luas',
    title: 'Keluasan (Area)',
    iconName: 'Maximize2',
    baseUnitSI: 'm2',
    baseUnitSILabel: 'Meter Persegi (m²)',
    units: [
      {
        id: 'meter_persegi',
        name: 'Meter Persegi',
        subText: 'm²',
        factorToStandard: 1,
        description: 'Unit asas Sistem Metrik (SI) untuk keluasan.',
        origins: 'Ditakrifkan secara antarabangsa sebagai keluasan sebuah segi empat sama bersisi 1 meter.'
      },
      {
        id: 'kaki_persegi',
        name: 'Kaki Persegi',
        subText: 'kaki² / sq ft',
        factorToStandard: 0.09290304,
        description: 'Unit sistem Imperial yang sangat kerap digunakan dalam hartanah Malaysia moden.',
        origins: 'Berasal daripada ukuran diraja British, digunapakai secara meluas dalam geran tanah.'
      },
      {
        id: 'ekar',
        name: 'Ekar',
        subText: 'ac / acre',
        factorToStandard: 4046.8564224,
        description: 'Unit tanah Imperial standard. 1 ekar bersamaan dengan 43,560 kaki persegi.',
        origins: 'Secara tradisi di Eropah, ekar ialah luas tanah yang boleh dibajak oleh seorang lelaki bersama sepasang lembu dalam satu hari.'
      },
      {
        id: 'hektar',
        name: 'Hektar',
        subText: 'ha',
        factorToStandard: 10000,
        description: 'Unit keluasan metrik bukan SI tetapi diterima rasmi di Malaysia untuk tanah berskala besar.',
        origins: 'Diperkenalkan di Perancis pada 1795 (berasal dari perkataan Greek "hekaton" bermaksud seratus).'
      },
      {
        id: 'jemba_kedah',
        name: 'Jemba (Kedah/Utara)',
        subText: '1 Jemba Kedah = 64 kaki²',
        factorToStandard: 64 * 0.09290304,
        description: 'Tradisi Utara. Ukuran keluasan sepetak kecil tanah seluas 8 kaki x 8 kaki.',
        origins: 'Digunakan secara tradisi dalam pertanian sawah bendang di Kedah, Perlis dan Pulau Pinang.'
      },
      {
        id: 'jemba_standard',
        name: 'Jemba (Standard/Selatan)',
        subText: '1 Jemba Biasa = 144 kaki²',
        factorToStandard: 144 * 0.09290304,
        description: 'Tradisi standard/selatan. Ditakrifkan sebagai 12 kaki x 12 kaki (atau 2 depa x 2 depa).',
        origins: 'Merupakan ukuran satu petak keluarga tradisional Melayu untuk berkebun atau rumah.'
      },
      {
        id: 'penjuru_kedah',
        name: 'Penjuru (Kedah/Utara)',
        subText: '1 Penjuru Kedah = 4 Jemba Kedah = 256 kaki²',
        factorToStandard: 256 * 0.09290304,
        description: 'Luas yang menyamai 4 Jemba Kedah. Sering disebut dalam geran-geran lama Kedah.',
        origins: 'Membahagikan lot sawah bendang bagi memudahkan pengiraan upah menuai padi.'
      },
      {
        id: 'penjuru_standard',
        name: 'Penjuru (Standard)',
        subText: '1 Penjuru Biasa = 4 Jemba Biasa = 576 kaki²',
        factorToStandard: 576 * 0.09290304,
        description: 'Luas menyamai 4 Jemba Standard biasa (576 kaki persegi).',
        origins: 'Digunakan di negeri-negeri selatan Semenanjung sebelum pemetaan British.'
      },
      {
        id: 'relung_kedah',
        name: 'Relung (Kedah/Utara)',
        subText: '1 Relung Kedah = 484 Jemba Kedah = 30,976 kaki²',
        factorToStandard: 30976 * 0.09290304,
        description: 'Sangat lazim di Kedah & Perlis. Menyamai kira-kira 0.71 ekar (2,877.9 m²).',
        origins: 'Keluasan purata tanah pesawahan bendang yang mampu dikerjakan oleh sepasang kerbau dalam masa satu hari suntuk.'
      },
      {
        id: 'relung_standard',
        name: 'Relung Standard (Orlong)',
        subText: '1 Relung Standard = 484 Jemba Biasa = 69,696 kaki²',
        factorToStandard: 69696 * 0.09290304,
        description: 'Unit Relung British/Standard. Menyamai kira-kira 1.6 ekar (6,475.0 m²).',
        origins: 'Digunakan oleh pentadbiran awal Selat (Pulau Pinang, sebahagian Perak) bagi menyelaraskan sukatan Melayu dengan Imperial.'
      }
    ]
  },
  panjang: {
    category: 'panjang',
    title: 'Panjang & Jarak (Length & Distance)',
    iconName: 'Ruler',
    baseUnitSI: 'm',
    baseUnitSILabel: 'Meter (m)',
    units: [
      {
        id: 'meter',
        name: 'Meter',
        subText: 'm',
        factorToStandard: 1,
        description: 'Unit asas SI untuk jarak dan panjang.',
        origins: 'Ditakrifkan sebagai jarak yang dilalui oleh cahaya dalam tiupan vakum selama 1/299,792,458 saat.'
      },
      {
        id: 'sentimeter',
        name: 'Sentimeter',
        subText: 'cm',
        factorToStandard: 0.01,
        description: 'Satu per seratus dari Meter.',
        origins: 'Sistem Metrik Perancis.'
      },
      {
        id: 'kilometer',
        name: 'Kilometer',
        subText: 'km',
        factorToStandard: 1000,
        description: 'Satu ribu Meter, kerap digunakan untuk ukuran jarak jauh.',
        origins: 'Sistem Metrik standard.'
      },
      {
        id: 'kaki',
        name: 'Kaki',
        subText: 'ft',
        factorToStandard: 0.3048,
        description: 'Unit Imperial. 1 kaki = 12 inci = 0.3048 meter.',
        origins: 'Asal-usul ukuran purba berdasarkan purata panjang telapak kaki manusia.'
      },
      {
        id: 'batu_mile',
        name: 'Batu (Sistem Imperial/Barat)',
        subText: 'mile',
        factorToStandard: 1609.344,
        description: 'Unit Imperial untuk jarak jauh. Lebih kurang 1.61 kilometer.',
        origins: 'Berasal dari istilah Latin "mille passus" bermaksud seribu langkah tentera Rom.'
      },
      {
        id: 'jengkal',
        name: 'Jengkal',
        subText: '2 jengkal = 1 hasta',
        factorToStandard: 0.2286,
        description: 'Dua jengkal menyamai satu Hasta (antara 22.8 - 23 cm).',
        origins: 'Ditakrif secara tradisi sebagai bukaan penuh jarak jari dari hujung ibu jari ke hujung jari kelinking.'
      },
      {
        id: 'hasta',
        name: 'Hasta',
        subText: '2 hasta = 1 ela / ½ depa',
        factorToStandard: 0.4572,
        description: 'Sama dengan 18 inci atau 0.4572 meter.',
        origins: 'Jarak purata dari lekuk siku tangan hingga hujung jari tengah yang dilunjurkan.'
      },
      {
        id: 'depa',
        name: 'Depa',
        subText: '1 depa = 4 hasta = 6 kaki',
        factorToStandard: 1.8288,
        description: 'Kira-kira 6 kaki atau 1.8288 meter (setara dengan depa Barat/fathom).',
        origins: 'Bukaan penuh mendepangkan kedua-dua belah tangan dari hujung jari tengah kanan ke hujung jari tengah kiri.'
      },
      {
        id: 'jemba_panjang_kedah',
        name: 'Jemba Panjang (Kedah)',
        subText: '1 Jemba Kedah = 8 kaki',
        factorToStandard: 8 * 0.3048,
        description: 'Jarak panjang 8 kaki atau sama dengan 1 depa + 2 hasta.',
        origins: 'Ukuran kayu ukur sawah tradisi bendang di Utara.'
      },
      {
        id: 'jemba_panjang_standard',
        name: 'Jemba Panjang (Standard)',
        subText: '1 Jemba Biasa = 12 kaki',
        factorToStandard: 12 * 0.3048,
        description: 'Sama dengan 12 kaki atau 2 depa secara rantai lurus.',
        origins: 'Digunakan untuk membina tiang sempadan atau tapak syaf bangunan Melayu melingkar.'
      },
      {
        id: 'rantai',
        name: 'Rantai (Gunter Chain)',
        subText: '1 Rantai = 66 kaki',
        factorToStandard: 20.1168,
        description: 'Satu Rantai Gunter (66 kaki). Sangat popular dalam kerja ukur sempadan tanah.',
        origins: 'Sistem rantai besi ukur diperkenalkan Edmund Gunter pada tahun 1620.'
      }
    ]
  },
  berat: {
    category: 'berat',
    title: 'Berat & Jisim (Weight & Mass)',
    iconName: 'Weight',
    baseUnitSI: 'kg',
    baseUnitSILabel: 'Kilogram (kg)',
    units: [
      {
        id: 'kilogram',
        name: 'Kilogram',
        subText: 'kg',
        factorToStandard: 1,
        description: 'Unit asas jisim dalam Sistem Metrik (SI).',
        origins: 'Ditakrifkan berdasarkan nilai pemalar Planck fizikal sejagat (h).'
      },
      {
        id: 'gram',
        name: 'Gram',
        subText: 'g',
        factorToStandard: 0.001,
        description: 'Satu per seribu dari sekilo.',
        origins: 'Metrik standard.'
      },
      {
        id: 'paun',
        name: 'Paun',
        subText: 'lb',
        factorToStandard: 0.45359237,
        description: 'Unit jisim Imperial standard barat.',
        origins: 'Berasal daripada perkataan Latin "Libra" (timbang).'
      },
      {
        id: 'auns',
        name: 'Auns',
        subText: 'oz',
        factorToStandard: 0.028349523,
        description: 'Satu per enam belas daripada satu paun.',
        origins: 'Sistem jisim Avoirdupois.'
      },
      {
        id: 'tahil',
        name: 'Tahil',
        subText: '16 tahil = 1 kati',
        factorToStandard: 0.03779936,
        description: 'Bersamaan dengan 37.8 gram. Digunakan untuk menimbang barangan kecil berharga.',
        origins: 'Mula digunakan sejak zaman Empayar Melayu Melaka hasil urus niaga pedagang Cina, bersandar pada ukuran Tahel.'
      },
      {
        id: 'kati',
        name: 'Kati',
        subText: '1 kati = 604.79 gram',
        factorToStandard: 0.60479,
        description: 'Menyamai kira-kira 1⅓ paun (0.60479 kg). Unit tradisional kedai runcit runcit basah lama.',
        origins: 'Secara meluas digunakan dalam jual beli barangan dapur seperti gula, kopi, dan sayuran sebelum kilogram diwajibkan.'
      },
      {
        id: 'pikul',
        name: 'Pikul',
        subText: '1 pikul = 100 kati = 60.48 kg',
        factorToStandard: 60.479,
        description: 'Bersamaan 100 kati (60.48 kg). Unit perdagangan untuk timbunan besar.',
        origins: 'Merupakan beban muatan maksimum yang mampu dipikul lurus oleh seorang lelaki kuat menggunakan sebatang kandar kayu.'
      },
      {
        id: 'koyan_berat',
        name: 'Koyan (Mass)',
        subText: '1 koyan = 40 pikul = 2,419 kg',
        factorToStandard: 2419.16,
        description: 'Jumlah berat komoditi sangat besar (2.42 tan metrik).',
        origins: 'Secara tradisi digunapakai untuk muatan sebatang perahu besar atau bekalan bahan ruji seperti beras guni utama.'
      }
    ]
  },
  isipadu: {
    category: 'isipadu',
    title: 'Sukatan Isi Padu & Gentang (Dry Volume & Capacity)',
    iconName: 'Droplet',
    baseUnitSI: 'l',
    baseUnitSILabel: 'Liter (L)',
    units: [
      {
        id: 'liter',
        name: 'Liter',
        subText: 'L',
        factorToStandard: 1,
        description: 'Unit penyukat isi padu standard metrik.',
        origins: 'Asalnya ditakrifkan sebagai isipadu satu desimeter padu (dm³) air tulen.'
      },
      {
        id: 'mililiter',
        name: 'Mililiter',
        subText: 'mL',
        factorToStandard: 0.001,
        description: 'Satu per seribu dari Liter.',
        origins: 'Metrik standard.'
      },
      {
        id: 'gelen_imp',
        name: 'Gelen Imperial',
        subText: 'UK gal',
        factorToStandard: 4.54609,
        description: 'Gelen British yang bersamaan tepat dengan 1 Gantang tradisional Malaysia.',
        origins: 'Ditetapkan pada tahun 1824 atas isipadu air seberat 10 paun.'
      },
      {
        id: 'kepul',
        name: 'Kepul / Leng',
        subText: '4 kepul = 1 cupak',
        factorToStandard: 1.13652 * 0.25,
        description: 'Satu per empat dari Cupak (Kira-kira 284 mL).',
        origins: 'Ukuran segenggam erat bijirin secara membukit di telapak tangan.'
      },
      {
        id: 'cupak',
        name: 'Cupak',
        subText: '4 cupak = 1 gantang',
        factorToStandard: 1.13652,
        description: 'Unit penilai isipadu menyamai kira-kira 1.136 liter (lebih kurang satu quart beras).',
        origins: 'Secara asal merupakan isipadu beras di dalam sebuah sarung tempurung kelapa separuh bulat bersaiz sederhana.'
      },
      {
        id: 'gantang',
        name: 'Gantang',
        subText: '1 gantang = 4.546 L',
        factorToStandard: 4.54609,
        description: 'Unit penimbang asas ruji di Malaysia. Ditakrif menyamai isipadu Gelen Imperial British (4.546 L).',
        origins: 'Ukuran sebuah bekas tin silinder besi penyukat beras tradisi yang diguna pakai pihak istana atau kerajaan tempatan.'
      },
      {
        id: 'para',
        name: 'Para / Nalih',
        subText: '1 para = 10 gantang',
        factorToStandard: 45.4609,
        description: 'Bersamaan dengan 10 gantang (kira-kira 45.46 liter).',
        origins: 'Sukatan berskala tinggi bagi penuaian padi di jelapang untuk dihantar ke kilang.'
      },
      {
        id: 'koyan_isipadu',
        name: 'Koyan (Volume)',
        subText: '1 koyan = 800 gantang',
        factorToStandard: 3636.872,
        description: 'Unit kapasiti tertinggi pengisian kapal laut tradisional (3,636.87 liter).',
        origins: 'Digunakan oleh pedagang pelabuhan Melayu untuk mengeksport komiditi pukal seperti beras dan garam.'
      }
    ]
  }
};

/**
 * Converts a value from one unit to another
 */
export function convertTraditional(
  value: number,
  fromUnitId: string,
  toUnitId: string,
  category: UnitCategory
): number {
  if (isNaN(value)) return 0;
  
  const categoryData = TRADITIONAL_UNIT_DATA[category];
  if (!categoryData) return 0;

  const fromUnit = categoryData.units.find(u => u.id === fromUnitId);
  const toUnit = categoryData.units.find(u => u.id === toUnitId);

  if (!fromUnit || !toUnit) return 0;

  // Step 1: Convert from source unit to the standard unit (SI base)
  const standardValue = value * fromUnit.factorToStandard;

  // Step 2: Convert from standard unit to the destination unit
  const finalValue = standardValue / toUnit.factorToStandard;

  return finalValue;
}

/**
 * Formats a number cleanly, avoiding exponential notation for typical values
 */
export function formatUnitValue(val: number): string {
  if (val === 0) return '0';
  
  // Format with high precision but strip trailing zeroes
  let formatted = '';
  if (val < 0.0001) {
    formatted = val.toExponential(4);
  } else if (val < 0.1) {
    formatted = val.toFixed(6);
  } else if (val < 10) {
    formatted = val.toFixed(4);
  } else {
    formatted = val.toFixed(3);
  }
  
  // Remove unnecessary trailing zeroes or decimals
  formatted = formatted.replace(/\.?0+$/, '');
  return formatted;
}

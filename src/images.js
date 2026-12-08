// ============================================================
// SEMUA GAMBAR WEBSITE DIATUR DI SINI.
// 1. Taruh file gambar di folder public/images/
// 2. Isi path-nya, contoh: hero: '/images/hero.jpg'
// Yang masih kosong ('') tetap tampil seperti placeholder semula.
// ============================================================

import clientBerca from './assets/pelanggan kami/berca sauti tobacc.webp';
import clientHarmoni from './assets/pelanggan kami/pt harmoni berkah saman.webp';
import clientGudangBaru from './assets/pelanggan kami/pt gudang baru berkah.webp';
import clientJayaMakmur from './assets/pelanggan kami/jaya makmur abadi.webp';
import clientGreenfields from './assets/pelanggan kami/greenfiields.svg';
import clientGacoan from './assets/pelanggan kami/gacoan.png';
import clientBsi from './assets/pelanggan kami/bsi(bintang sayap insan).webp';
import partnerZKTeco from './assets/MITRA/ZKTeco.png';
import partnerWatchGuard from './assets/MITRA/watchguard.png';
import partnerVertiv from './assets/MITRA/vertiv.webp';
import partnerUbiquiti from './assets/MITRA/Ubiquiti.webp';
import partnerSynology from './assets/MITRA/synology.webp';
import partnerSupermicro from './assets/MITRA/supermicro.webp';
import partnerSophos from './assets/MITRA/sophos.webp';
import partnerRuijie from './assets/MITRA/ruiji.webp';
import partnerRuckus from './assets/MITRA/ruckus.webp';
import partnerQNAP from './assets/MITRA/QNAP.webp';
import partnerPC from './assets/MITRA/pc.webp';
import partnerMikroTik from './assets/MITRA/mikrotik.webp';
import partnerLenovo from './assets/MITRA/Lenovo.webp';
import partnerHuawei from './assets/MITRA/huawei.webp';
import partnerHPE from './assets/MITRA/HPE.webp';
import partnerHikvision from './assets/MITRA/Hickvision.png';
import partnerH3C from './assets/MITRA/h3c.webp';
import partnerFortinet from './assets/MITRA/fortinet.webp';
import partnerEaton from './assets/MITRA/eaton.webp';
import partnerDSPPA from './assets/MITRA/dsppa.webp';
import partnerDell from './assets/MITRA/dell.webp';
import partnerDahua from './assets/MITRA/dahua.webp';
import partnerCisco from './assets/MITRA/cisco.webp';
import partnerCiscoMeraki from './assets/MITRA/cisco meraki.webp';
import partnerAruba from './assets/MITRA/aruba.webp';

export const IMAGES = {
  hero: '',        // gambar besar di beranda (rasio kira-kira 4:3)
  tentang: '',     // bagian Tentang Kami (kira-kira 4:3)

  layanan: {       // tab Layanan Kami; isi path foto sendiri atau kosongkan untuk aset light/dark bawaan
    systemIntegrator: '',
    managedServices: '',
  },

  logoKlien: [
    clientBerca,
    clientHarmoni,
    clientGudangBaru,
    clientJayaMakmur,
    clientGreenfields,
    clientGacoan,
    clientBsi,
  ],

  logoPartner: {
    'Aruba': partnerAruba,
    'Cisco': partnerCisco,
    'Cisco Meraki': partnerCiscoMeraki,
    'Dahua': partnerDahua,
    'Dell': partnerDell,
    'DSPPA': partnerDSPPA,
    'Eaton': partnerEaton,
    'Fortinet': partnerFortinet,
    'H3C': partnerH3C,
    'Hikvision': partnerHikvision,
    'HPE': partnerHPE,
    'Huawei': partnerHuawei,
    'Lenovo': partnerLenovo,
    'MikroTik': partnerMikroTik,
    'PC': partnerPC,
    'QNAP': partnerQNAP,
    'Ruckus': partnerRuckus,
    'Ruijie': partnerRuijie,
    'Sophos': partnerSophos,
    'Supermicro': partnerSupermicro,
    'Synology': partnerSynology,
    'Ubiquiti': partnerUbiquiti,
    'Vertiv': partnerVertiv,
    'WatchGuard': partnerWatchGuard,
    'ZKTeco': partnerZKTeco,
  },

  blog: {          // thumbnail & gambar utama artikel (16:9)
    'keamanan-jaringan': '',
    'migrasi-cloud': '',
    'helpdesk-terkelola': '',
    'arsitektur-jaringan': '',
    'backup-3-2-1': '',
    'ups-ems': '',
  },

  produk: {        // foto produk, PNG/WebP latar transparan paling bagus
    'asi3214a-w-e1': '/images/produk/asi3214a-w-e1.webp',
    'asi6214s-pw-e1': '/images/produk/asi6214s-pw-e1.webp',
    'sdt6e432-8p-mb-a-pv1': '/images/produk/sdt6e432-8p-mb-a-pv1.webp',
    'x-spans-series': '',
    'rack-server': '',
    'firebox-m295': '',
    'firebox-m495': '',
    'firebox-m395': '',
    'firebox-m595': '',
  },
};

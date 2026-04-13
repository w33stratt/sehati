using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Layanan.TUKS.Penyesuaian
{
    [Flags]
    public enum PenyesuaianTuksCategory
    {
        None = 0,
        MemilikiLegalitasSebelumBerlakunyaPm12 = 1, // FULL PROPERTY, BELUM ADA TUKS
        PenambahanBidangUsaha = 2,
        PenyusutanFasilitas = 4,
        PerubahanPengawasUpt = 8,
        PerubahanNama = 16,
        TersusMenjadiTuks = 32, // DOCUMENT ONLY, SISANYA CLONE
        GarisPantaiMenjadiTuks = 64, // JALAN SENDIRI, FULL PROPERTY, BELUM ADA TUKS
        PemindahanAset = 128, // JALAN SENDIRI
        Penyesuaian = 256
    }
}

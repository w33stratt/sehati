using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Layanan.TERSUS.Penyesuaian
{
    [Flags]
    public enum PenyesuaianTersusCategory
    {
        None = 0,
        MemilikiLegalitasSebelumBerlakunyaPm12 = 1, // FULL PROPERTY, BELUM ADA TERSUS
        PenambahanBidangUsaha = 2,
        PenyusutanFasilitas = 4,
        PerubahanPengawasUpt = 8,
        PerubahanNama = 16,
        TuksMenjadiTersus = 32, 
        GarisPantaiMenjadiTersus = 64, // JALAN SENDIRI, FULL PROPERTY, BELUM ADA TERSUS
        PemindahanAset = 128, // JALAN SENDIRI
        Penyesuaian = 256
    }
}

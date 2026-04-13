using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model
{
    public enum BusinessType
    {
        PerusahaanTerbatas = 1,
        PerseroanKomanditer = 2,
        BadanUsahaPemerintah = 4,
        Firma = 5,
        PersekutuanPerdata = 6,
        Koperasi = 7,
        Yayasan = 10,
        BentukUsahaTetap = 16,
        Perseorangan = 17,
        BadanLayananUmum = 18,
        BadanHukumSelainPtYayasanDanKoperasi = 29
    }
}

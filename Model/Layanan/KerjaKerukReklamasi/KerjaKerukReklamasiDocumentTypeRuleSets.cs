using System.Collections.Generic;

namespace Model.Layanan.KerjaKerukReklamasi
{
    public static class KerjaKerukReklamasiDocumentTypeRuleSets
    {
        public static readonly List<KerjaKerukReklamasiDocumentType> DocumentTypesGenerated = new List<KerjaKerukReklamasiDocumentType>
        {
            KerjaKerukReklamasiDocumentType.Invoice,
            KerjaKerukReklamasiDocumentType.SuratIjin,
            KerjaKerukReklamasiDocumentType.Receipt,
        };
    }
}

using System.Collections.Generic;

namespace Model.Layanan.KerjaReklamasi
{
    public static class KerjaReklamasiDocumentTypeRuleSets
    {
        public static readonly List<KerjaReklamasiDocumentType> DocumentTypesGenerated = new List<KerjaReklamasiDocumentType>
        {
            KerjaReklamasiDocumentType.Invoice,
            KerjaReklamasiDocumentType.SuratIjin,
            KerjaReklamasiDocumentType.Receipt,
        };
    }
}

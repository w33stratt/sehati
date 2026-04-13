using System.Collections.Generic;

namespace Model.Layanan.KerjaKeruk
{
    public static class KerjaKerukDocumentTypeRuleSets
    {
        public static readonly List<KerjaKerukDocumentType> DocumentTypesGenerated = new List<KerjaKerukDocumentType>
        {
            KerjaKerukDocumentType.Invoice,
            KerjaKerukDocumentType.SuratIjin,
            KerjaKerukDocumentType.Receipt,
        };
    }
}

using System.Collections.Generic;

namespace Model.Layanan.Sutt
{
    public static class SuttDocumentTypeRuleSets
    {
        public static readonly List<SuttDocumentType> DocumentTypesGenerated = new List<SuttDocumentType>
        {
            SuttDocumentType.Invoice,
            SuttDocumentType.SuratIjin,
            SuttDocumentType.Receipt,
        };
    }
}

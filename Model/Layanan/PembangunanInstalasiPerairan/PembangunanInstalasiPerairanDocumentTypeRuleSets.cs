using System.Collections.Generic;

namespace Model.Layanan.PembangunanInstalasiPerairan
{
    public static class PembangunanInstalasiPerairanDocumentTypeRuleSets
    {
        public static readonly List<PembangunanInstalasiPerairanDocumentType> DocumentTypesGenerated = new List<PembangunanInstalasiPerairanDocumentType>
        {
            PembangunanInstalasiPerairanDocumentType.Invoice,
            PembangunanInstalasiPerairanDocumentType.SuratIjin,
            PembangunanInstalasiPerairanDocumentType.Receipt,
        };
    }
}

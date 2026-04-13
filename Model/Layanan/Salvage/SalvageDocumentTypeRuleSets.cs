using System.Collections.Generic;

namespace Model.Layanan.Salvage
{
    public static class SalvageDocumentTypeRuleSets
    {
        public static readonly List<SalvageDocumentType> DocumentTypesGenerated = new List<SalvageDocumentType>
        {
            SalvageDocumentType.Invoice,
            SalvageDocumentType.SuratIjin,
            SalvageDocumentType.Receipt,
        };
    }
}

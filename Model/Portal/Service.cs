using Model.Common;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Portal
{
    public class Service : BaseEntity<long>
    {
        public string Name { get; set; }
        public string Description { get; set; }
        public string Url { get; set; }
        public bool IsPublished { get; set; }
        public int Order { get; set; }

        [ForeignKey("FkIconId")]
        public Upload Icon { get; set; }
        public long? FkIconId { get; set; }

        [ForeignKey("FkServiceCategoryId")]
        public ServiceCategory ServiceCategory { get; set; }
        public long? FkServiceCategoryId { get; set; }


        [ForeignKey("FkSatuanKerjaId")]
        public SatuanKerja SatuanKerja { get; set; }
        public string FkSatuanKerjaId { get; set; }

        public List<ServiceDocument> Documents { get; set; }
    }
}

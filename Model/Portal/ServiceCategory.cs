using Model.Common;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Portal
{
    public class ServiceCategory : BaseEntity<long>
    {
        public string Name { get; set; }
        public string Description { get; set; }
        public bool IsPublished { get; set; }
        public int Order { get; set; }

        [ForeignKey("FkIconId")]
        public Upload Icon { get; set; }
        public long? FkIconId { get; set; }

        public List<Service> Services { get; set; }
    }
}

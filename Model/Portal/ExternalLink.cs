using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Portal
{
    public class ExternalLink : BaseEntity<long>
    {
        public string Name { get; set; }
        public string Description { get; set; }
        public string Url { get; set; }
        public bool IsPublished { get; set; }
        public int Order { get; set; }

        [ForeignKey("FkImageId")]
        public Upload Image { get; set; }
        public long? FkImageId { get; set; }
    }
}

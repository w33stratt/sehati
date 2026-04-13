using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Model.Common;


namespace Model.Portal
{
    public class Announcement : BaseEntity<long>
    {
        public string Title { get; set; }
        public string Description { get; set; }
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public bool IsPublished { get; set; }
        public int Order { get; set; }

        [ForeignKey("FkImageId")]
        public Upload Image { get; set; }
        public long? FkImageId { get; set; }
    }
}

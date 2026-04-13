using Model.Common;
using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Portal
{
    public class ServiceDocument : BaseEntity<long>
    {
        public string Title { get; set; }
        public DateTime UploadDate { get; set; }

        [ForeignKey("FkServiceId")]
        public Service Service { get; set; }
        public long FkServiceId { get; set; }

        [ForeignKey("FkDocumentId")]
        public Upload Document { get; set; }
        public long? FkDocumentId { get; set; }
    }
}

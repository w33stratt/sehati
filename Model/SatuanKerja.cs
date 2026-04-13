using MicrovacWebCore;
using Model.Common;
using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model
{
    public class SatuanKerja : IModel<string>
    {
        [Key]
        public string Id { get; set; }
        public string Code { get; set; }
        public string Name { get; set; }
        public string Type { get; set; }
        public string Classification { get; set; }
        public string Category { get; set; }
        public string UptName { get; set; }
        public bool IsActive { get; set; }
        public string Version { get; set; }
        public DateTime? DeletedAt { get; set; }

        [ForeignKey(nameof(FkRegionId))]
        public Region Region { get; set; }
        public string FkRegionId { get; set; }
    }
}

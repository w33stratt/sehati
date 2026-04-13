using MicrovacWebCore;
using Model.Common;
using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model
{
    public class Port : IModel<string>
    {
        [Key]
        public string Id { get; set; }
        public string Code { get; set; }
        public string Name { get; set; }
        public bool? IsWilker { get; set; }
        public bool IsActive { get; set; }
        public string Version { get; set; }
        public DateTime? DeletedAt { get; set; }

        [ForeignKey(nameof(FkSatuanKerjaId))]
        public SatuanKerja SatuanKerja { get; set; }
        public string FkSatuanKerjaId { get; set; }

        [ForeignKey(nameof(FkRegionId))]
        public Region Region { get; set; }
        public string FkRegionId { get; set; }
    }
}

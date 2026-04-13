using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using MicrovacWebCore;
using Model.Common;

namespace Model
{
    public class PassengerPort : IModel<string>
    {
        [Key]
        public string Id { get; set; }
        public string Code { get; set; }
        public string Name { get; set; }
        public bool? IsWilker { get; set; }
        public bool IsActive { get; set; }
        public string Version { get; set; }
        public int TimeZone { get; set; }
        public DateTime? DeletedAt { get; set; }

        [ForeignKey(nameof(FkRegionId))]
        public Region Region { get; set; }
        public string FkRegionId { get; set; }
    }
}

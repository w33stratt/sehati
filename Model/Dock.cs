using Model.Common;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model
{
    public class Dock : BaseEntity<long>
    {
        public string Name { get; set; }
        public string Description { get; set; }        
        
        [ForeignKey(nameof(FkTypeId))]
        public DockType Type { get; set; }
        public long FkTypeId { get; set; }

        public List<DockCoordinate> DockCoordinates { get; set; } = [];
        public List<DockInfo> Infos { get; set; } = [];
    }
}

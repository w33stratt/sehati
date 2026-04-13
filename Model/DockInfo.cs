using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model
{
    public class DockInfo : BaseEntity<long>
    {
        public string Key { get; set; }
        public string StringValue { get; set; }
        public decimal? NumberValue { get; set; }
        public bool IsString { get; set; }

        [ForeignKey(nameof(FkDockId))]
        public Dock Dock { get; set; }
        public long FkDockId { get; set; }
        public int SortOrder { get; set; }

    }
}

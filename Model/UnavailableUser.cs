using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model
{
    public class UnavailableUser : BaseEntity<long>
    {
        [ForeignKey(nameof(FkUserId))]
        public SehatiUser SehatiUser { get; set; }
        public string FkUserId { get; set; }
    }
}

using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.EBLANKO;
public class EblankoGlobalService : BaseEntity<long>
{
    public string PayerName { get; set; }
    public string PayerNpwp { get; set; }
    public string PayerPhoneNumber { get; set; }
    public string PayerAddress { get; set; }    

    [ForeignKey(nameof(FkEntityId))]
    public Eblanko Entity { get; set; }
    public long FkEntityId { get; set; }
}

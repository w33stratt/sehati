using Model.Common;
using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.EBLANKO;
public class EblankoConcessionService : BaseEntity<long>
{
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public string LegalEntityName {  get; set; }
    public string LegalEntityNpwp { get; set; }
    public string LegalEntityAddress { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public Eblanko Entity { get; set; }
    public long FkEntityId { get; set; }
}

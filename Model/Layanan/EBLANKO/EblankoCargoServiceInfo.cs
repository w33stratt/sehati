using Model.Common;
using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.EBLANKO;

// JASA BARANG
public class EblankoCargoServiceInfo : BaseEntity<long>
{
    public EblankoCargoServiceType Type { get; set; }
    public string CargoType { get; set; }
    public long Quantity { get; set; }
    public string Unit { get; set; }
    public EblankoCargoDestinationType DestinationType { get; set; }

    [ForeignKey(nameof(FkEntityId))]
    public Eblanko Entity { get; set; }
    public long FkEntityId { get; set; }
}

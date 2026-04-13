using Model.Common;
using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model.Layanan.EBLANKO;
public class EblankoGlobalServiceInfo : BaseEntity<long>
{
    public string VehicleType { get; set; } // Jenis Kendaraan
    public string TicketNumber { get; set; } // Nomor Karcis
    public string Category { get; set; } // Golongan (I, II, III, IV, V, VI)
    public DateTime? EntryTime { get; set; } // Waktu Masuk
    public DateTime? ExitTime { get; set; } // Waktu Keluar
    public decimal ParkingFee { get; set; } // Biaya Parkir
    public decimal FivePercentParkingFee { get; set; } // 5% Biaya Parkir

    [ForeignKey(nameof(FkEntityId))]
    public Eblanko Entity { get; set; }
    public long FkEntityId { get; set; }
}

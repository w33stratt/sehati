using Model.Common;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model
{
    public class PaymentDetail : BaseEntity<long>
    {
        public decimal Volume { get; set; }
        public decimal Total { get; set; }
        public decimal? ExchangeRate { get; set; }
        public string Unit { get; set; }
        public decimal? BasicRate { get; set; } // Tarif Dasar untuk tipe perhitungan menggunakan Persen

        [ForeignKey(nameof(FkPaymentId))]
        public Payment Payment { get; set; }
        public long FkPaymentId { get; set; }

        [ForeignKey(nameof(FkTariffId))]
        public Tariff Tariff { get; set; }
        public long FkTariffId { get; set; }
    }
}

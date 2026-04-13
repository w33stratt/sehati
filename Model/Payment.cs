using Model.Common;
using System;
using System.Collections.Generic;

namespace Model
{
    public class Payment : BaseEntity<long>
    {
        public DateTime Date { get; set; }
        public string EchelonCode { get; set; }
        public string SatkerCode { get; set; }
        public string PnbpType { get; set; }
        public string CurrencyCode { get; set; }
        public decimal Total { get; set; }

        public DateTime? FirstDate { get; set; } // TODO: MAKE THIS NOT NULLABLE
        public int FineCount { get; set; }
        public decimal FineAmount { get; set; }

        public List<SimponiBilling> Billings { get; set; } = [];
        public List<PaymentDetail> PaymentDetails { get; set; } = [];
    }
}

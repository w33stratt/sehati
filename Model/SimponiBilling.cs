using Model.Common;
using System;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model
{
	public class SimponiBilling : BaseEntity<long>
    {
        public string Code { get; set; }
		public string EchelonCode { get; set; }
		public string SatkerCode { get; set; }
		public string InvoiceNumber { get; set; }
        public DateTime Date { get; set; }
        public DateTime ExpiredDate { get; set; }
        public DateTime? PaidDate { get; set; }       

        public string TrxId { get; set; }
        public DateTime? TrxDate { get; set; }
        public string StatusCode { get; set; }
        public string StatusMessage { get; set; }
        public string Ntb { get; set; }
        public string Ntpn { get; set; }        
        public string BankPerception { get; set; }
        public string PaymentChannel { get; set; }
		public DateTime? BookDate { get; set; }

        public bool IsManual { get; set; }
        public DateTime? JobCancellationDate { get; set; }

        [ForeignKey(nameof(FkPaymentId))]
        public Payment Payment { get; set; }
        public long? FkPaymentId { get; set; }
    }
}

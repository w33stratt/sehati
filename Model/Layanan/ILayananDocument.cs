using System;

namespace Model.Layanan
{
	public interface ILayananDocument
    {
        public string Number { get; set; }
        public DateTime? Date { get; set; }
		public DateTime? ExpiredDate { get; set; }
        public bool? IsLifetime { get; set; }
		public string Issuer { get; set; }
        public string Description { get; set; }        
        public Upload Upload { get; set; }
        public long FkUploadId { get; set; }
    }
}

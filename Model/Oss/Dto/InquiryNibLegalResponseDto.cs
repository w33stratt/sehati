using System;
using System.Collections.Generic;

namespace Model.Oss.Dto
{
    // Refer to ServiceExternal.Helpers InquiryNibLegalContractResolver for deserializing from OSS
    public class InquiryNibLegalResponseDto
    {
        public string OssId { get; set; }
        public string Nib { get; set; }
        public DateTime NibDate { get; set; }
        public DateTime? NibChangeDate { get; set; }
        public NibStatus NibStatus { get; set; }
        public string LegalEntityStatus { get; set; }
        public BusinessType BusinessType { get; set; }
        public string Name { get; set; }
        public string Npwp { get; set; }
        public string Email { get; set; }
        public string PhoneNumber { get; set; }
        public string Address { get; set; }
        public string AdministrativeAreaLevel4Name { get; set; }
        public string AdministrativeAreaLevel5Name { get; set; }
        public string PostalCode { get; set; }
        public string AktaPengesahanNumber { get; set; }
        public DateTime? AktaPengesahanDate { get; set; }
        public string RegionId { get; set; }
        public string InvestmentStatus { get; set; }
        public decimal TotalBasicCapital { get; set; }
        public decimal TotalSubscribedCapital { get; set; }
        public decimal TotalCapitalInCash { get; set; }
        public List<OssPersonInChargeDto> PersonsInCharge { get; set; } = [];
        public List<OssShareholderDto> Shareholders { get; set; } = [];
    }
}

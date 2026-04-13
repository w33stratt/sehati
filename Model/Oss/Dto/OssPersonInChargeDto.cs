using MicrovacWebCore.Helpers;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Oss.Dto
{
    // Refer to ServiceExternal.Helpers InquiryNibLegalContractResolver which include OssPersonInChargeContractResolver for deserializing from OSS
    public class OssPersonInChargeDto
    {
        public string ForeignerFlag { get; set; }
        public string IdentityNumber { get; set; }
        public string Name { get; set; }
        public string Position { get; set; }
        public string Npwp { get; set; }
        public string Address { get; set; }
        public string StreetName { get; set; }
        public string BlockName { get; set; }
        public string AdministrativeAreaLevel4Name { get; set; }
        public string AdministrativeAreaLevel5Name { get; set; }
        public string RegionId { get; set; }
        public string PostalCode { get; set; }
        public string TelephoneNumber { get; set; }
        public string HandphoneNumber { get; set; }
        public string FaxNumber { get; set; }
        public string Email { get; set; }
    }
}

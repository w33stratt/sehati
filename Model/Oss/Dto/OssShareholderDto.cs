using MicrovacWebCore.Helpers;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Oss.Dto
{
    // Refer to ServiceExternal.Helpers InquiryNibLegalContractResolver which include OssShareholderContractResolver for deserializing from OSS
    public class OssShareholderDto
    {
        public string ForeignerFlag { get; set; }
        public decimal TotalModalPemegang { get; set; }
        public string Position { get; set; }
        public string Name { get; set; }
        public string IdentityNumber { get; set; }
        public string Npwp { get; set; }
        public string Address { get; set; }
        public string FaxNumber { get; set; }
        public string Email { get; set; }
    }
}

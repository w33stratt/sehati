using Model.Oss.Dto;
using Newtonsoft.Json.Serialization;
using System.Collections.Generic;

namespace ServiceExternal.Helpers
{
    public class OssShareholderContractResolver : DefaultContractResolver
    {
        private Dictionary<string, string> PropertyMappings { get; set; }

        public OssShareholderContractResolver()
        {
            PropertyMappings = new Dictionary<string, string>
            {
                {nameof(OssShareholderDto.ForeignerFlag), "flag_asing"},
                {nameof(OssShareholderDto.TotalModalPemegang), "total_modal_pemegang"},
                {nameof(OssShareholderDto.Position), "jabatan_pemegang_saham"},
                {nameof(OssShareholderDto.Name), "nama_pemegang_saham"},
                {nameof(OssShareholderDto.IdentityNumber), "no_identitas_pemegang_saham"},
                {nameof(OssShareholderDto.Npwp), "npwp_pemegang_saham"},
                {nameof(OssShareholderDto.Address), "alamat_pemegang_saham"},
                {nameof(OssShareholderDto.FaxNumber), "fax_pemegang_saham"},
                {nameof(OssShareholderDto.Email), "email_pemegang_saham"}
            };
        }

        protected override string ResolvePropertyName(string propertyName)
        {
            var resolved = PropertyMappings.TryGetValue(propertyName, out string resolvedName);
            return resolved ? resolvedName : base.ResolvePropertyName(propertyName);
        }
    }
}

using Model.Oss.Dto;
using Newtonsoft.Json.Serialization;
using System.Collections.Generic;

namespace ServiceExternal.Helpers
{
    public class OssPersonInChargeContractResolver : DefaultContractResolver
    {
        private Dictionary<string, string> PropertyMappings { get; set; }

        public OssPersonInChargeContractResolver()
        {
            PropertyMappings = new Dictionary<string, string>
            {
                {nameof(OssPersonInChargeDto.ForeignerFlag), "flag_asing"},
                {nameof(OssPersonInChargeDto.IdentityNumber), "no_identitas_penanggung_jwb"},
                {nameof(OssPersonInChargeDto.Name), "nama_penanggung_jwb"},
                {nameof(OssPersonInChargeDto.Position), "jabatan_penanggung_jwb"},
                {nameof(OssPersonInChargeDto.Npwp), "npwp_penanggung_jwb"},
                {nameof(OssPersonInChargeDto.Address), "alamat_penanggung_jwb"},
                {nameof(OssPersonInChargeDto.StreetName), "jalan_penanggung_jwb"},
                {nameof(OssPersonInChargeDto.BlockName), "blok_penanggung_jwb"},
                {nameof(OssPersonInChargeDto.AdministrativeAreaLevel4Name), "kelurahan_penanggung_jwb"},
                {nameof(OssPersonInChargeDto.AdministrativeAreaLevel5Name), "rt_rw_penanggung_jwb"},
                {nameof(OssPersonInChargeDto.RegionId), "daerah_id_penanggung_jwb"},
                {nameof(OssPersonInChargeDto.PostalCode), "kode_pos_penanggung_jwb"},
                {nameof(OssPersonInChargeDto.TelephoneNumber), "no_telp_penanggung_jwb"},
                {nameof(OssPersonInChargeDto.HandphoneNumber), "no_hp_penanggung_jwb"},
                {nameof(OssPersonInChargeDto.FaxNumber), "no_fax_penanggung_jwb"},
                {nameof(OssPersonInChargeDto.Email), "email_penanggung_jwb"}
            };
        }

        protected override string ResolvePropertyName(string propertyName)
        {
            var resolved = PropertyMappings.TryGetValue(propertyName, out string resolvedName);
            return resolved ? resolvedName : base.ResolvePropertyName(propertyName);
        }
    }
}

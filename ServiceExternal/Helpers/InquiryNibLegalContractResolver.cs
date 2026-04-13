using MicrovacWebCore.Helpers;
using Model.Oss.Dto;
using Newtonsoft.Json;
using Newtonsoft.Json.Serialization;
using System;
using System.Collections.Generic;
using System.Reflection;

namespace ServiceExternal.Helpers
{
    public class InquiryNibLegalContractResolver : DefaultContractResolver
    {
        private Dictionary<string, string> PropertyMappings { get; set; }

        private readonly OssPersonInChargeContractResolver ossPersonInChargeContractResolver;
        private readonly OssShareholderContractResolver ossShareholderContractResolver;

        public InquiryNibLegalContractResolver()
        {
            ossPersonInChargeContractResolver = new OssPersonInChargeContractResolver();
            ossShareholderContractResolver = new OssShareholderContractResolver();

            PropertyMappings = new Dictionary<string, string>
            {
                {nameof(InquiryNibLegalResponseDto.OssId), "oss_id"},
                {nameof(InquiryNibLegalResponseDto.Nib), "nib"},
                {nameof(InquiryNibLegalResponseDto.NibDate), "tgl_terbit_nib"},
                {nameof(InquiryNibLegalResponseDto.NibChangeDate), "tgl_perubahan_nib"},
                {nameof(InquiryNibLegalResponseDto.NibStatus), "status_nib"},
                {nameof(InquiryNibLegalResponseDto.LegalEntityStatus), "status_badan_hukum"},
                {nameof(InquiryNibLegalResponseDto.BusinessType), "jenis_perseroan"},
                {nameof(InquiryNibLegalResponseDto.Name), "nama_perseroan"},
                {nameof(InquiryNibLegalResponseDto.Npwp), "npwp_perseroan"},
                {nameof(InquiryNibLegalResponseDto.Email), "email_perusahaan"},
                {nameof(InquiryNibLegalResponseDto.PhoneNumber), "nomor_telpon_perseroan"},
                {nameof(InquiryNibLegalResponseDto.Address), "alamat_perseroan"},
                {nameof(InquiryNibLegalResponseDto.AdministrativeAreaLevel4Name), "kelurahan_perseroan"},
                {nameof(InquiryNibLegalResponseDto.AdministrativeAreaLevel5Name), "rt_rw_perseroan"},
                {nameof(InquiryNibLegalResponseDto.PostalCode), "kode_pos_perseroan"},
                {nameof(InquiryNibLegalResponseDto.AktaPengesahanNumber), "no_pengesahan"},
                {nameof(InquiryNibLegalResponseDto.AktaPengesahanDate), "tgl_pengesahan"},
                {nameof(InquiryNibLegalResponseDto.RegionId), "perseroan_daerah_id"},
                {nameof(InquiryNibLegalResponseDto.InvestmentStatus), "status_penanaman_modal"},
                {nameof(InquiryNibLegalResponseDto.TotalBasicCapital), "total_modal_dasar"},
                {nameof(InquiryNibLegalResponseDto.TotalSubscribedCapital), "total_modal_ditempatkan"},
                {nameof(InquiryNibLegalResponseDto.TotalCapitalInCash), "dalam_bentuk_uang"},
                {nameof(InquiryNibLegalResponseDto.PersonsInCharge), "penanggung_jwb"},
                {nameof(InquiryNibLegalResponseDto.Shareholders), "pemegang_saham"} 
            };
        }

        protected override JsonProperty CreateProperty(MemberInfo member, MemberSerialization memberSerialization)
        {
            JsonProperty property = base.CreateProperty(member, memberSerialization);

            if (property.DeclaringType == typeof(InquiryNibLegalResponseDto) && property.UnderlyingName == nameof(InquiryNibLegalResponseDto.NibDate))
                property.Converter = new DateFormatConverter("yyyy-MM-dd");
            if (property.DeclaringType == typeof(InquiryNibLegalResponseDto) && property.UnderlyingName == nameof(InquiryNibLegalResponseDto.NibChangeDate))
                property.Converter = new DateFormatConverter("yyyy-MM-dd");
            if (property.DeclaringType == typeof(InquiryNibLegalResponseDto) && property.UnderlyingName == nameof(InquiryNibLegalResponseDto.AktaPengesahanDate))
                property.Converter = new DateFormatConverter("yyyy-MM-dd");

            return property;
        }

        protected override JsonContract CreateContract(Type objectType)
        {
            if (objectType == typeof(OssPersonInChargeDto))
                return ossPersonInChargeContractResolver.ResolveContract(objectType);
            if (objectType == typeof(OssShareholderDto))
                return ossShareholderContractResolver.ResolveContract(objectType);

            return base.CreateContract(objectType);
        }

        protected override string ResolvePropertyName(string propertyName)
        {
            var resolved = PropertyMappings.TryGetValue(propertyName, out string resolvedName);
            return resolved ? resolvedName : base.ResolvePropertyName(propertyName);
        }
    }
}

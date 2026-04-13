using Model.Dto;
using Newtonsoft.Json.Serialization;
using System;
using System.Collections.Generic;

namespace ServiceDocument.Helpers
{
    public class VerifyDocumentContractResolver : DefaultContractResolver
    {
        private Dictionary<string, string> PropertyMappings { get; set; }
        private readonly VerifyDocumentDetailContractResolver verifyDocumentDetailContractResolver;
        private readonly VerifyDocumentTsaInfoContractResolver verifyDocumentTsaInfoContractResolver;
        private readonly VerifyDocumentSignerInfoContractResolver verifyDocumentSignerInfoContractResolver;
        private readonly VerifyDocumentSignatureDocumentContractResolver verifyDocumentSignatureDocumentContractResolver;

        public VerifyDocumentContractResolver()
        {
            verifyDocumentDetailContractResolver = new VerifyDocumentDetailContractResolver();
            verifyDocumentTsaInfoContractResolver = new VerifyDocumentTsaInfoContractResolver();
            verifyDocumentSignerInfoContractResolver = new VerifyDocumentSignerInfoContractResolver();
            verifyDocumentSignatureDocumentContractResolver = new VerifyDocumentSignatureDocumentContractResolver();

            PropertyMappings = new Dictionary<string, string>
            {
                {nameof(VerifyDocumentResponseDto.Name), "nama_dokumen"},
                {nameof(VerifyDocumentResponseDto.TotalSignature), "jumlah_signature"},
                {nameof(VerifyDocumentResponseDto.Notes), "notes"},
                {nameof(VerifyDocumentResponseDto.Details), "details"},
                {nameof(VerifyDocumentResponseDto.Summary), "summary"},
            };
        }

        protected override JsonContract CreateContract(Type objectType)
        {
            if (objectType == typeof(VerifyDocumentDetailDto))
                return verifyDocumentDetailContractResolver.ResolveContract(objectType);
            if (objectType == typeof(VerifyDocumentTsaInfoDto))
                return verifyDocumentTsaInfoContractResolver.ResolveContract(objectType);
            if (objectType == typeof(VerifyDocumentSignerInfoDto))
                return verifyDocumentSignerInfoContractResolver.ResolveContract(objectType);
            if (objectType == typeof(VerifyDocumentSignatureDocumentDto))
                return verifyDocumentSignatureDocumentContractResolver.ResolveContract(objectType);

            return base.CreateContract(objectType);
        }

        protected override string ResolvePropertyName(string propertyName)
        {
            var resolved = PropertyMappings.TryGetValue(propertyName, out string resolvedName);
            return resolved ? resolvedName : base.ResolvePropertyName(propertyName);
        }
    }

    public class VerifyDocumentDetailContractResolver : DefaultContractResolver
    {
        private Dictionary<string, string> PropertyMappings { get; set; }
        private readonly VerifyDocumentTsaInfoContractResolver verifyDocumentTsaInfoContractResolver;
        private readonly VerifyDocumentSignerInfoContractResolver verifyDocumentSignerInfoContractResolver;
        private readonly VerifyDocumentSignatureDocumentContractResolver verifyDocumentSignatureDocumentContractResolver;

        public VerifyDocumentDetailContractResolver()
        {
            verifyDocumentTsaInfoContractResolver = new VerifyDocumentTsaInfoContractResolver();
            verifyDocumentSignerInfoContractResolver = new VerifyDocumentSignerInfoContractResolver();
            verifyDocumentSignatureDocumentContractResolver = new VerifyDocumentSignatureDocumentContractResolver();

            PropertyMappings = new Dictionary<string, string>
            {
                {nameof(VerifyDocumentDetailDto.TsaInfo), "info_tsa"},
                {nameof(VerifyDocumentDetailDto.SignatureField), "signature_field"},
                {nameof(VerifyDocumentDetailDto.SignerInfo), "info_signer"},
                {nameof(VerifyDocumentDetailDto.SignatureDocument), "signature_document"},
            };
        }

        protected override JsonContract CreateContract(Type objectType)
        {
            if (objectType == typeof(VerifyDocumentTsaInfoDto))
                return verifyDocumentTsaInfoContractResolver.ResolveContract(objectType);
            if (objectType == typeof(VerifyDocumentSignerInfoDto))
                return verifyDocumentSignerInfoContractResolver.ResolveContract(objectType);
            if (objectType == typeof(VerifyDocumentSignatureDocumentDto))
                return verifyDocumentSignatureDocumentContractResolver.ResolveContract(objectType);

            return base.CreateContract(objectType);
        }

        protected override string ResolvePropertyName(string propertyName)
        {
            var resolved = PropertyMappings.TryGetValue(propertyName, out string resolvedName);
            return resolved ? resolvedName : base.ResolvePropertyName(propertyName);
        }
    }

    public class VerifyDocumentTsaInfoContractResolver : DefaultContractResolver
    {
        private Dictionary<string, string> PropertyMappings { get; set; }

        public VerifyDocumentTsaInfoContractResolver()
        {
            PropertyMappings = new Dictionary<string, string>
            {
                {nameof(VerifyDocumentTsaInfoDto.Name), "name"},
                {nameof(VerifyDocumentTsaInfoDto.CertificateValidity), "tsa_cert_validity"},
            };
        }

        protected override string ResolvePropertyName(string propertyName)
        {
            var resolved = PropertyMappings.TryGetValue(propertyName, out string resolvedName);
            return resolved ? resolvedName : base.ResolvePropertyName(propertyName);
        }
    }

    public class VerifyDocumentSignerInfoContractResolver : DefaultContractResolver
    {
        private Dictionary<string, string> PropertyMappings { get; set; }

        public VerifyDocumentSignerInfoContractResolver()
        {
            PropertyMappings = new Dictionary<string, string>
            {
                {nameof(VerifyDocumentSignerInfoDto.IssuerDn), "issuer_dn"},
                {nameof(VerifyDocumentSignerInfoDto.SignerName), "signer_name"},
                {nameof(VerifyDocumentSignerInfoDto.SignerCertificateValidity), "signer_cert_validity"},
                {nameof(VerifyDocumentSignerInfoDto.SignerDn), "signer_dn"},
                {nameof(VerifyDocumentSignerInfoDto.CertificateUserCertified), "cert_user_certified"},
            };
        }

        protected override string ResolvePropertyName(string propertyName)
        {
            var resolved = PropertyMappings.TryGetValue(propertyName, out string resolvedName);
            return resolved ? resolvedName : base.ResolvePropertyName(propertyName);
        }
    }

    public class VerifyDocumentSignatureDocumentContractResolver : DefaultContractResolver
    {
        private Dictionary<string, string> PropertyMappings { get; set; }

        public VerifyDocumentSignatureDocumentContractResolver()
        {
            PropertyMappings = new Dictionary<string, string>
            {
                {nameof(VerifyDocumentSignatureDocumentDto.SignedUsingTsa), "signed_using_tsa"},
                {nameof(VerifyDocumentSignatureDocumentDto.Reason), "reason"},
                {nameof(VerifyDocumentSignatureDocumentDto.DocumentIntegrity), "document_integrity"},
                {nameof(VerifyDocumentSignatureDocumentDto.SignatureValue), "signature_value"},
                {nameof(VerifyDocumentSignatureDocumentDto.SignedIn), "signed_in"},
                {nameof(VerifyDocumentSignatureDocumentDto.Location), "location"},
                {nameof(VerifyDocumentSignatureDocumentDto.HashValue), "hash_value"},
            };
        }

        protected override string ResolvePropertyName(string propertyName)
        {
            var resolved = PropertyMappings.TryGetValue(propertyName, out string resolvedName);
            return resolved ? resolvedName : base.ResolvePropertyName(propertyName);
        }
    }
}

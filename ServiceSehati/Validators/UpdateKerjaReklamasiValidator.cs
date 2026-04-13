using FluentValidation;
using Model.Layanan.KerjaReklamasi;
using System.Linq;
using System.Xml;

namespace ServiceSehati.Validators
{
    public class UpdateKerjaReklamasiValidator : AbstractValidator<KerjaReklamasi>
    {

        public UpdateKerjaReklamasiValidator(KerjaReklamasiValidatorType validatorType, bool validateDocuments = true)
        {
            SetupBaseRules(validatorType);

            if (validateDocuments)
            {
                SetupDocumentRules(validatorType);
            }
        }

        private void SetupBaseRules(KerjaReklamasiValidatorType validatorType)
        {
            switch (validatorType)
            {
                case KerjaReklamasiValidatorType.FormPemohon:
                case KerjaReklamasiValidatorType.PerpanjanganFormPemohon:
                    if (validatorType == KerjaReklamasiValidatorType.PerpanjanganFormPemohon)
                    {
                        RuleFor(e => e.FkRenewalSourceId).NotEmpty().WithMessage("Kegiatan Kerja yang akan diperpanjang belum dipilih.");
                        RuleFor(e => e.RemainingWaterReclamationArea).NotEmpty().WithMessage(KerjaReklamasiValidationMessage.EmptyRemainingWaterReclamationArea);
                        RuleFor(e => e.RemainingReclamationMaterialVolume).NotEmpty().WithMessage(KerjaReklamasiValidationMessage.EmptyRemainingReclamationMaterialVolume);
                    }

                    RuleFor(e => e.ActivityIssuer).NotEmpty().WithMessage(KerjaReklamasiValidationMessage.EmptyActivityIssuer);
                    RuleFor(e => e.ActivityDocNumber).NotEmpty().WithMessage(KerjaReklamasiValidationMessage.EmptyActivityDocNumber);
                    RuleFor(e => e.ActivityDocDate).NotEmpty().WithMessage(KerjaReklamasiValidationMessage.EmptyActivityDocDate);
                    RuleFor(e => e.BusinessType).NotEmpty().WithMessage(KerjaReklamasiValidationMessage.EmptyBusinessType);
                    RuleFor(e => e.KbliId).NotEmpty().WithMessage(KerjaReklamasiValidationMessage.EmptyKbliId);
                    RuleFor(e => e.NauticalChartNumber).NotEmpty().WithMessage(KerjaReklamasiValidationMessage.EmptyNauticalChartNumber);
                    RuleFor(e => e.PermitType).NotEmpty().WithMessage(KerjaReklamasiValidationMessage.EmptyPermitType);
                    RuleFor(e => e.PortType).NotEmpty().WithMessage(KerjaReklamasiValidationMessage.EmptyPortType);
                    RuleFor(e => e.ReclamationArea).NotEmpty().WithMessage(KerjaReklamasiValidationMessage.EmptyReclamationArea);
                    RuleFor(e => e.ReclamationMaterialArea).NotEmpty().WithMessage(KerjaReklamasiValidationMessage.EmptyReclamationMaterialArea);

                    RuleFor(e => e.FkCompanyId).NotEmpty().WithMessage(CommonValidationMessage.EmptyCompany);

                    RuleFor(e => e.Locations).NotEmpty().WithMessage(KerjaReklamasiValidationMessage.EmptyLocations);
                    RuleFor(e => e.Equipments).NotEmpty().WithMessage(KerjaReklamasiValidationMessage.EmptyEquipments);

                    // todo: dokumen kontrak kerja
                    break;
                case KerjaReklamasiValidatorType.FormSertifikatStandar:
                    RuleFor(e => e.Consideration).NotEmpty().WithMessage(KerjaReklamasiValidationMessage.EmptyConsideration);
                    RuleFor(e => e.PersonInCharge).NotEmpty().WithMessage(KerjaReklamasiValidationMessage.EmptyPersonInCharge);
                    break;
                case KerjaReklamasiValidatorType.PerpanjanganFormSertifikatStandar:
                    RuleFor(e => e.JustificationReasons).NotEmpty().WithMessage(KerjaReklamasiValidationMessage.EmptyJustificationReasons);
                    break;
                default:
                    RuleFor(e => validatorType)
                        .Must(_ => false)  
                        .WithMessage(CommonValidationMessage.ValidationTypeNotDefined);
                    break;
            }
        }

        private void SetupDocumentRules(KerjaReklamasiValidatorType validatorType)
        {
            var restrictedDocumentTypes = KerjaReklamasiDocumentTypeRuleSets.DocumentTypesGenerated;

            switch (validatorType)
            {
                case KerjaReklamasiValidatorType.FormSertifikatStandar:
                case KerjaReklamasiValidatorType.PerpanjanganFormSertifikatStandar:
                    RuleFor(e => e.Documents)
                    .Cascade(CascadeMode.Stop)
                    .Must(documents =>
                    {
                        return (documents.Where(document => KerjaReklamasiDocumentType.DokumenBeritaAcara == document.Type).ToList().Count > 0);
                    }).WithMessage("Dokumen Berita Acara tidak boleh kosong");
                    break;
                default:
                    RuleFor(e => e.Documents)
                        .Cascade(CascadeMode.Stop)
                        .NotEmpty().WithMessage(CommonValidationMessage.EmptyDocument)
                        .Must(documents =>
                        {
                            return !(documents.Where(document => restrictedDocumentTypes.Contains(document.Type)).ToList().Count > 0);
                        }).WithMessage(CommonValidationMessage.RestrictedDocumentType);
                    break; 
            }
        }

    }
}

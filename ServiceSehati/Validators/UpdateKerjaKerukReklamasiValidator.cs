using FluentValidation;
using Model.Layanan.KerjaKerukReklamasi;
using System.Linq;

namespace ServiceSehati.Validators
{
    public class UpdateKerjaKerukReklamasiValidator : AbstractValidator<KerjaKerukReklamasi>
    {

        public UpdateKerjaKerukReklamasiValidator(KerjaKerukReklamasiValidatorType validatorType, bool validateDocuments = true)
        {
            SetupBaseRules(validatorType);

            if (validateDocuments)
            {
                SetupDocumentRules(validatorType);
            }
        }

        private void SetupBaseRules(KerjaKerukReklamasiValidatorType validatorType)
        {
            switch (validatorType)
            {
                case KerjaKerukReklamasiValidatorType.FormPemohon:
                    RuleFor(e => e.ActivityIssuer).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyActivityIssuer);
                    RuleFor(e => e.ActivityDocNumber).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyActivityDocNumber);
                    RuleFor(e => e.ActivityDocDate).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyActivityDocDate);
                    RuleFor(e => e.BusinessType).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyBusinessType);
                    RuleFor(e => e.Activities).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyActivities);
                    RuleFor(e => e.WaterReclamationArea).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyWaterReclamationArea);
                    RuleFor(e => e.KbliId).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyKbliId);
                    RuleFor(e => e.NauticalChartNumber).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyNauticalChartNumber);
                    RuleFor(e => e.PermitType).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyPermitType);
                    RuleFor(e => e.TotalVolume).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyTotalVolume);

                    RuleFor(e => e.FkCompanyId).NotEmpty().WithMessage(CommonValidationMessage.EmptyCompany);

                    RuleFor(e => e.KerukEquipments).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyKerukEquipments);
                    RuleFor(e => e.ReklamasiEquipments).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyReklamasiEquipments);
                    RuleFor(e => e.KerukRegions).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyKerukRegions);
                    RuleFor(e => e.ReklamasiRegions).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyReklamasiRegions);
                    RuleFor(e => e.Locations).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyLocations);

                    // todo: dokumen kontrak kerja
                    break;
                case KerjaKerukReklamasiValidatorType.PerpanjanganFormPemohon:

                    RuleFor(e => e.ActivityIssuer).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyActivityIssuer);
                    RuleFor(e => e.ActivityDocNumber).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyActivityDocNumber);
                    RuleFor(e => e.ActivityDocDate).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyActivityDocDate);

                    RuleFor(e => e.RemainingWaterReclamationArea).NotEmpty().WithMessage(KerjaReklamasiValidationMessage.EmptyRemainingWaterReclamationArea);
                    RuleFor(e => e.RemainingReclamationMaterialVolume).NotEmpty().WithMessage(KerjaReklamasiValidationMessage.EmptyRemainingReclamationMaterialVolume);

                    RuleFor(e => e.BusinessType).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyBusinessType);
                    RuleFor(e => e.WaterReclamationArea).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyWaterReclamationArea);
                    RuleFor(e => e.KbliId).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyKbliId);
                    RuleFor(e => e.NauticalChartNumber).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyNauticalChartNumber);
                    RuleFor(e => e.PermitType).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyPermitType);
                    RuleFor(e => e.TotalVolume).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyTotalVolume);

                    RuleFor(e => e.FkCompanyId).NotEmpty().WithMessage(CommonValidationMessage.EmptyCompany);

                    RuleFor(e => e.Locations).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyLocations);
                    RuleFor(e => e.Activities).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyActivities);
                    RuleFor(e => e.KerukEquipments).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyKerukEquipments);
                    RuleFor(e => e.KerukRegions).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyKerukRegions);
                    RuleFor(e => e.ReklamasiEquipments).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyReklamasiEquipments);
                    RuleFor(e => e.ReklamasiRegions).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyReklamasiRegions);

                    // todo: dokumen kontrak kerja
                    break;
                case KerjaKerukReklamasiValidatorType.FormSertifikatStandar:
                    RuleFor(e => e.Consideration).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyConsideration);
                    RuleFor(e => e.PersonInCharge).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyPersonInCharge);
                    break;

                case KerjaKerukReklamasiValidatorType.PerpanjanganFormSertifikatStandar:
                    RuleFor(e => e.JustificationReasons).NotEmpty().WithMessage(KerjaKerukReklamasiValidationMessage.EmptyJustificationReasons);
                    break;

                default:
                    RuleFor(e => validatorType)
                        .Must(_ => false)  
                        .WithMessage(CommonValidationMessage.ValidationTypeNotDefined);
                    break;
            }
        }

        private void SetupDocumentRules(KerjaKerukReklamasiValidatorType validatorType)
        {
            var restrictedDocumentTypes = KerjaKerukReklamasiDocumentTypeRuleSets.DocumentTypesGenerated;

            switch (validatorType)
            {
                case KerjaKerukReklamasiValidatorType.FormSertifikatStandar:
                case KerjaKerukReklamasiValidatorType.PerpanjanganFormSertifikatStandar:
                    RuleFor(e => e.Documents)
                        .Cascade(CascadeMode.Stop)
                        .Must(documents =>
                        {
                            return (documents.Where(document => KerjaKerukReklamasiDocumentType.DokumenBeritaAcaraHasilAudit == document.Type).ToList().Count > 0);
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

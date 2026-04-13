using FluentValidation;
using Model.Layanan.KerjaKeruk;
using System.Linq;

namespace ServiceSehati.Validators
{
    public class UpdateKerjaKerukValidator : AbstractValidator<KerjaKeruk>
    {

        public UpdateKerjaKerukValidator(KerjaKerukValidatorType validatorType, bool validateDocuments = true)
        {
            SetupBaseRules(validatorType);

            if (validateDocuments)
            {
                SetupDocumentRules(validatorType);
            }
        }

        private void SetupBaseRules(KerjaKerukValidatorType validatorType)
        {
            switch (validatorType)
            {
                case KerjaKerukValidatorType.FormPemohon:
                    RuleFor(e => e.ActivityIssuer).NotEmpty().WithMessage(KerjaKerukValidationMessage.EmptyActivityIssuer);
                    RuleFor(e => e.ActivityDocNumber).NotEmpty().WithMessage(KerjaKerukValidationMessage.EmptyActivityDocNumber);
                    RuleFor(e => e.ActivityDocDate).NotEmpty().WithMessage(KerjaKerukValidationMessage.EmptyActivityDocDate);
                    RuleFor(e => e.BusinessType).NotEmpty().WithMessage(KerjaKerukValidationMessage.EmptyBusinessType);
                    RuleFor(e => e.DumpingLocationType).NotEmpty().WithMessage(KerjaKerukValidationMessage.EmptyDumpingLocationType);
                    RuleFor(e => e.KbliId).NotEmpty().WithMessage(KerjaKerukValidationMessage.EmptyKbliId);
                    RuleFor(e => e.NauticalChartNumber).NotEmpty().WithMessage(KerjaKerukValidationMessage.EmptyNauticalChartNumber);
                    RuleFor(e => e.PermitType).NotEmpty().WithMessage(KerjaKerukValidationMessage.EmptyPermitType);
                    RuleFor(e => e.PortType).NotEmpty().WithMessage(KerjaKerukValidationMessage.EmptyPortType);

                    RuleFor(e => e.FkCompanyId).NotEmpty().WithMessage(CommonValidationMessage.EmptyCompany);

                    RuleFor(e => e.Activities).NotEmpty().WithMessage(KerjaKerukValidationMessage.EmptyActivities);
                    RuleFor(e => e.Equipments).NotEmpty().WithMessage(KerjaKerukValidationMessage.EmptyEquipments);
                    RuleFor(e => e.Locations).NotEmpty().WithMessage(KerjaKerukValidationMessage.EmptyLocations);

                    // todo: dokumen kontrak kerja
                    break;
                case KerjaKerukValidatorType.PerpanjanganFormPemohon:
                    RuleFor(e => e.ActivityIssuer).NotEmpty().WithMessage(KerjaKerukValidationMessage.EmptyActivityIssuer);
                    RuleFor(e => e.ActivityDocNumber).NotEmpty().WithMessage(KerjaKerukValidationMessage.EmptyActivityDocNumber);
                    RuleFor(e => e.ActivityDocDate).NotEmpty().WithMessage(KerjaKerukValidationMessage.EmptyActivityDocDate);
                    RuleFor(e => e.BusinessType).NotEmpty().WithMessage(KerjaKerukValidationMessage.EmptyBusinessType);
                    RuleFor(e => e.DumpingLocationType).NotEmpty().WithMessage(KerjaKerukValidationMessage.EmptyDumpingLocationType);
                    RuleFor(e => e.KbliId).NotEmpty().WithMessage(KerjaKerukValidationMessage.EmptyKbliId);
                    RuleFor(e => e.NauticalChartNumber).NotEmpty().WithMessage(KerjaKerukValidationMessage.EmptyNauticalChartNumber);
                    RuleFor(e => e.PermitType).NotEmpty().WithMessage(KerjaKerukValidationMessage.EmptyPermitType);
                    RuleFor(e => e.PortType).NotEmpty().WithMessage(KerjaKerukValidationMessage.EmptyPortType);

                    RuleFor(e => e.FkCompanyId).NotEmpty().WithMessage(CommonValidationMessage.EmptyCompany);

                    // todo: dokumen kontrak kerja
                    break;
                case KerjaKerukValidatorType.FormSertifikatStandar:
                    RuleFor(e => e.Consideration).NotEmpty().WithMessage(KerjaKerukValidationMessage.EmptyConsideration);
                    RuleFor(e => e.PersonInCharge).NotEmpty().WithMessage(KerjaKerukValidationMessage.EmptyPersonInCharge);
                    break;

                case KerjaKerukValidatorType.PerpanjanganFormSertifikatStandar:
                    RuleFor(e => e.JustificationReasons).NotEmpty().WithMessage(KerjaKerukValidationMessage.EmptyJustificationReasons);
                    break;

                default:
                    RuleFor(e => validatorType)
                        .Must(_ => false)  
                        .WithMessage(CommonValidationMessage.ValidationTypeNotDefined);
                    break;
            }
        }

        private void SetupDocumentRules(KerjaKerukValidatorType validatorType)
        {
            var restrictedDocumentTypes = KerjaKerukDocumentTypeRuleSets.DocumentTypesGenerated;

            switch (validatorType)
            {
                case KerjaKerukValidatorType.FormSertifikatStandar:
                case KerjaKerukValidatorType.PerpanjanganFormSertifikatStandar:
                    RuleFor(e => e.Documents)
                        .Cascade(CascadeMode.Stop)
                        .Must(documents =>
                        {
                         return (documents.Where(document => KerjaKerukDocumentType.DokumenBeritaAcara == document.Type).ToList().Count > 0);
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

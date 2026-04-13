using FluentValidation;
using Model.Layanan.Sutt;
using System.Linq;

namespace ServiceSehati.Validators
{
    public class UpdateSuttValidator : AbstractValidator<Sutt>
    {

        public UpdateSuttValidator(SuttValidatorType validatorType, bool validateDocuments = true)
        {
            SetupBaseRules(validatorType);

            if (validateDocuments)
            {
                SetupDocumentRules();
            }
        }

        private void SetupBaseRules(SuttValidatorType validatorType)
        {
            switch (validatorType)
            {
                case SuttValidatorType.FormPemohon:
                    RuleFor(e => e.BusinessType).NotEmpty().WithMessage(SuttValidationMessage.EmptyBusinessType);
                    RuleFor(e => e.ProjectAddress).NotEmpty().WithMessage(SuttValidationMessage.EmptyProjectAddress);
                    RuleFor(e => e.FkCompanyId).NotEmpty().WithMessage(CommonValidationMessage.EmptyCompany);
                    break;
                case SuttValidatorType.FormEvaluator:
                    RuleFor(e => e.BuildingLocations).NotEmpty().WithMessage(SuttValidationMessage.EmptyBuildingLocations);
                    RuleFor(e => e.BuildFulfillment).NotEmpty().WithMessage(SuttValidationMessage.EmptyBuildFulfillment);
                    RuleFor(e => e.InstallationObject).NotEmpty().WithMessage(SuttValidationMessage.EmptyInstallationObject);
                    break;
                default:
                    RuleFor(e => validatorType)
                        .Must(_ => false)  
                        .WithMessage(CommonValidationMessage.ValidationTypeNotDefined);
                    break;
            }
        }

        private void SetupDocumentRules()
        {
            var restrictedDocumentTypes = SuttDocumentTypeRuleSets.DocumentTypesGenerated;

            RuleFor(e => e.Documents)
                .Cascade(CascadeMode.Stop)
                .NotEmpty().WithMessage(CommonValidationMessage.EmptyDocument)
                .Must(documents =>
                {
                    return !(documents.Where(document => restrictedDocumentTypes.Contains(document.Type)).ToList().Count > 0);
                }).WithMessage(CommonValidationMessage.RestrictedDocumentType);
        }

    }
}

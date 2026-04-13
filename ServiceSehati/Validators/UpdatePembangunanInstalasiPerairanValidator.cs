using FluentValidation;
using Model.Layanan.PembangunanInstalasiPerairan;
using System.Linq;

namespace ServiceSehati.Validators
{
    public class UpdatePembangunanInstalasiPerairanValidator : AbstractValidator<PembangunanInstalasiPerairan>
    {

        public UpdatePembangunanInstalasiPerairanValidator(PembangunanInstalasiPerairanValidatorType validatorType, bool validateDocuments = true)
        {
            SetupBaseRules(validatorType);

            if (validateDocuments)
            {
                SetupDocumentRules();
            }
        }

        private void SetupBaseRules(PembangunanInstalasiPerairanValidatorType validatorType)
        {
            switch (validatorType)
            {
                case PembangunanInstalasiPerairanValidatorType.FormPemohon:
                    RuleFor(e => e.BusinessType).NotEmpty().WithMessage(PembangunanInstalasiPerairanValidationMessage.EmptyBusinessType);
                    RuleFor(e => e.ProjectAddress).NotEmpty().WithMessage(PembangunanInstalasiPerairanValidationMessage.EmptyProjectAddress);
                    RuleFor(e => e.FkCompanyId).NotEmpty().WithMessage(CommonValidationMessage.EmptyCompany);
                    break;
                case PembangunanInstalasiPerairanValidatorType.FormEvaluator:
                    RuleFor(e => e.BuildFulfillment).NotEmpty().WithMessage(PembangunanInstalasiPerairanValidationMessage.EmptyBuildFulfillment);
                    RuleFor(e => e.Security).NotEmpty().WithMessage(PembangunanInstalasiPerairanValidationMessage.EmptySecurity);
                    RuleFor(e => e.InstallationObject).NotEmpty().WithMessage(PembangunanInstalasiPerairanValidationMessage.EmptyInstallationObject);
                    RuleFor(e => e.BuildingLocations).NotEmpty().WithMessage(PembangunanInstalasiPerairanValidationMessage.EmptyBuildingLocations);
                    RuleFor(e => e.InstallationLocations).NotEmpty().WithMessage(PembangunanInstalasiPerairanValidationMessage.EmptyInstallationLocations);
                    RuleFor(e => e.Protections).NotEmpty().WithMessage(PembangunanInstalasiPerairanValidationMessage.EmptyProtections);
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
            var restrictedDocumentTypes = PembangunanInstalasiPerairanDocumentTypeRuleSets.DocumentTypesGenerated;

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

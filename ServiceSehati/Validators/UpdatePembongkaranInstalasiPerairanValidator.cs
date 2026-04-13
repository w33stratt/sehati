using FluentValidation;
using Model.Layanan.PembongkaranInstalasiPerairan;
using System.Linq;

namespace ServiceSehati.Validators
{
    public class UpdatePembongkaranInstalasiPerairanValidator : AbstractValidator<PembongkaranInstalasiPerairan>
    {

        public UpdatePembongkaranInstalasiPerairanValidator(PembongkaranInstalasiPerairanValidatorType validatorType, bool validateDocuments = true)
        {
            SetupBaseRules(validatorType);

            if (validateDocuments)
            {
                SetupDocumentRules();
            }
        }

        private void SetupBaseRules(PembongkaranInstalasiPerairanValidatorType validatorType)
        {
            switch (validatorType)
            {
                case PembongkaranInstalasiPerairanValidatorType.FormPemohon:
                    RuleFor(e => e.BusinessType).NotEmpty().WithMessage(PembongkaranInstalasiPerairanValidationMessage.EmptyBusinessType);
                    RuleFor(e => e.ProjectAddress).NotEmpty().WithMessage(PembongkaranInstalasiPerairanValidationMessage.EmptyProjectAddress);
                    RuleFor(e => e.FkCompanyId).NotEmpty().WithMessage(CommonValidationMessage.EmptyCompany);
                    break;
                case PembongkaranInstalasiPerairanValidatorType.FormEvaluator:
                    RuleFor(e => e.BuildingLocations).NotEmpty().WithMessage(PembongkaranInstalasiPerairanValidationMessage.EmptyBuildingLocations);
                    RuleFor(e => e.InstallationObject).NotEmpty().WithMessage(PembongkaranInstalasiPerairanValidationMessage.EmptyInstallationObject);
                    RuleFor(e => e.Protections).NotEmpty().WithMessage(PembongkaranInstalasiPerairanValidationMessage.EmptyProtections);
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
            var restrictedDocumentTypes = PembongkaranInstalasiPerairanDocumentTypeRuleSets.DocumentTypesGenerated;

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

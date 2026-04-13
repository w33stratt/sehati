using FluentValidation;
using Model.Layanan.PemanfaatanInstalasiPerairan;
using System.Linq;

namespace ServiceSehati.Validators
{
    public class UpdatePemanfaatanInstalasiPerairanValidator : AbstractValidator<PemanfaatanInstalasiPerairan>
    {

        public UpdatePemanfaatanInstalasiPerairanValidator(PemanfaatanInstalasiPerairanValidatorType validatorType, bool validateDocuments = true)
        {
            SetupBaseRules(validatorType);

            if (validateDocuments)
            {
                SetupDocumentRules();
            }
        }

        private void SetupBaseRules(PemanfaatanInstalasiPerairanValidatorType validatorType)
        {
            switch (validatorType)
            {
                case PemanfaatanInstalasiPerairanValidatorType.FormPemohon:
                    RuleFor(e => e.BusinessType).NotEmpty().WithMessage(PemanfaatanInstalasiPerairanValidationMessage.EmptyBusinessType);
                    RuleFor(e => e.ProjectAddress).NotEmpty().WithMessage(PemanfaatanInstalasiPerairanValidationMessage.EmptyProjectAddress);
                    RuleFor(e => e.FkCompanyId).NotEmpty().WithMessage(CommonValidationMessage.EmptyCompany);
                    break;

                case PemanfaatanInstalasiPerairanValidatorType.FormEvaluator:
                    RuleFor(e => e.PermitFulfillment).NotEmpty().WithMessage(PemanfaatanInstalasiPerairanValidationMessage.EmptyPermitFulfillment);
                    RuleFor(e => e.InstallationObject).NotEmpty().WithMessage(PemanfaatanInstalasiPerairanValidationMessage.EmptyInstallationObject);
                    RuleFor(e => e.RelatedDocNumber).NotEmpty().WithMessage(PemanfaatanInstalasiPerairanValidationMessage.EmptyRelatedDocNumber);
                    RuleFor(e => e.RelatedDocDate).NotEmpty().WithMessage(PemanfaatanInstalasiPerairanValidationMessage.EmptyRelatedDocDate);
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
            var restrictedDocumentTypes = PemanfaatanInstalasiPerairanDocumentTypeRuleSets.DocumentTypesGenerated;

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

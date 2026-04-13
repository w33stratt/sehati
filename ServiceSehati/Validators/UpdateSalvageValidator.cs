using FluentValidation;
using Model.Layanan.Salvage;
using System.Linq;

namespace ServiceSehati.Validators
{
    public class UpdateSalvageValidator : AbstractValidator<Salvage>
    {

        public UpdateSalvageValidator(SalvageValidatorType validatorType, bool validateDocuments = true)
        {
            SetupBaseRules(validatorType);

            if (validateDocuments)
            {
                SetupDocumentRules();
            }
        }

        private void SetupBaseRules(SalvageValidatorType validatorType)
        {
            switch (validatorType)
            {
                case SalvageValidatorType.FormPemohon:
                    RuleFor(e => e.BusinessType).NotEmpty().WithMessage(SalvageValidationMessage.EmptyBusinessType);
                    RuleFor(e => e.ProjectAddress).NotEmpty().WithMessage(SalvageValidationMessage.EmptyProjectAddress);
                    RuleFor(e => e.FkCompanyId).NotEmpty().WithMessage(CommonValidationMessage.EmptyCompany);
                    break;
                case SalvageValidatorType.FormEvaluator:
                    RuleFor(e => e.ActivityObject).NotEmpty().WithMessage(SalvageValidationMessage.EmptyActivityObject);
                    RuleFor(e => e.ActivityImplementation).NotEmpty().WithMessage(SalvageValidationMessage.EmptyActivityImplementation);
                    RuleFor(e => e.Coordinates).NotEmpty().WithMessage(SalvageValidationMessage.EmptyCoordinates);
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
            var restrictedDocumentTypes = SalvageDocumentTypeRuleSets.DocumentTypesGenerated;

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

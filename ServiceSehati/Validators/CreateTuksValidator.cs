using FluentValidation;
using Model.Layanan.TUKS.Base;
using System.Collections.Generic;

namespace ServiceSehati.Validators
{
    public class CreateTuksValidator : AbstractValidator<Tuks>
    {
        public CreateTuksValidator() : this(true)
        {
        }

        public CreateTuksValidator(bool validateDocuments = true)
        {
            SetupBaseRules();

            if (validateDocuments)
            {
                var mustHaveDocumentTypes = new List<TuksDocumentType> {
                    TuksDocumentType.NibBerbasisResiko,
                    TuksDocumentType.IzinUsaha,
                    TuksDocumentType.DokumenHakTanah,
                    TuksDocumentType.DokumenLingkunganHidup
                };

                SetupDocumentRules(mustHaveDocumentTypes);
            }
        }

        private void SetupBaseRules()
        {
            RuleFor(e => e.PoolSize).NotEmpty().WithMessage(TuksValidationMessage.EmptyPoolSize);
            RuleFor(e => e.PoolDepth).NotEmpty().WithMessage(TuksValidationMessage.EmptyPoolDepth);
            RuleFor(e => e.ChannelLength).NotEmpty().WithMessage(TuksValidationMessage.EmptyChannelLength);
            RuleFor(e => e.ChannelWidth).NotEmpty().WithMessage(TuksValidationMessage.EmptyChannelWidth);
            RuleFor(e => e.ChannelDepth).NotEmpty().WithMessage(TuksValidationMessage.EmptyChannelDepth);
            RuleFor(e => e.DistanceToPort).NotEmpty().WithMessage(TuksValidationMessage.EmptyDistanceToPort);

            RuleFor(e => e.WestBorder).NotEmpty().WithMessage(TuksValidationMessage.EmptyWestBorder);
            RuleFor(e => e.EastBorder).NotEmpty().WithMessage(TuksValidationMessage.EmptyEastBorder);
            RuleFor(e => e.NorthBorder).NotEmpty().WithMessage(TuksValidationMessage.EmptyNorthBorder);
            RuleFor(e => e.SouthBorder).NotEmpty().WithMessage(TuksValidationMessage.EmptySouthBorder);

            RuleFor(e => e.SbnpFacilities).Empty().WithMessage(TuksValidationMessage.FilledSbnpFacilities);

            RuleFor(e => e.Address).NotEmpty().WithMessage(TuksValidationMessage.EmptyAddress);
            RuleFor(e => e.ProjectAddress).NotEmpty().WithMessage(TuksValidationMessage.EmptyProjectAddress);
            RuleFor(e => e.DistanceFromProject).NotEmpty().WithMessage(TuksValidationMessage.EmptyDistanceFromProject);

            RuleFor(e => e.FkRegionId).NotEmpty().WithMessage(TuksValidationMessage.EmptyRegion);
            RuleFor(e => e.FkProjectRegionId).NotEmpty().WithMessage(TuksValidationMessage.EmptyProjectRegion);

            RuleFor(e => e.FkPortId).NotEmpty().WithMessage(TuksValidationMessage.EmptyPort);
            RuleFor(e => e.FkPortAuthorityId).NotEmpty().WithMessage(TuksValidationMessage.EmptyPortAuthority);
            RuleFor(e => e.FkNavigationDistrictId).NotEmpty().WithMessage(TuksValidationMessage.EmptyNavigationDistrict);
            RuleFor(e => e.FkCompanyId).NotEmpty().WithMessage(TuksValidationMessage.EmptyCompany);
            RuleFor(e => e.FkOwnerId).NotEmpty().WithMessage(TuksValidationMessage.EmptyCompany);

            RuleFor(e => e.TuksKblis).NotEmpty().WithMessage(TuksValidationMessage.EmptyKbli);
            RuleFor(e => e.TuksDocks).NotEmpty().WithMessage(TuksValidationMessage.EmptyDocks);    
        }

        private void SetupDocumentRules(IList<TuksDocumentType> documentTypes)
        {
            RuleFor(e => e.Documents).NotEmpty().WithMessage(TuksValidationMessage.EmptyDocument);
            RuleFor(e => e.Documents).Must(documents =>
            {
                foreach (var documentType in documentTypes)
                {
                    var document = documents.Find(f => f.Type == documentType);
                    if (document == null || document.FkUploadId == 0)
                        return false;
                }

                return true;
            });
        }
    }
}

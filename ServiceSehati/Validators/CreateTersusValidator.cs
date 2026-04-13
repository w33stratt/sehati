using FluentValidation;
using Model.Layanan.TERSUS.Base;
using System.Collections.Generic;

namespace ServiceSehati.Validators
{
    public class CreateTersusValidator : AbstractValidator<Tersus>
    {
        public CreateTersusValidator() : this(true)
        {
        }

        public CreateTersusValidator(bool validateDocuments = true)
        {
            SetupBaseRules();

            if (validateDocuments)
            {
                var mustHaveDocumentTypes = new List<TersusDocumentType> {
                    TersusDocumentType.NibBerbasisResiko,
                    TersusDocumentType.IzinUsaha,
                    TersusDocumentType.DokumenHakTanah,
                    TersusDocumentType.DokumenLingkunganHidup
                };

                SetupDocumentRules(mustHaveDocumentTypes);
            }
        }

        private void SetupBaseRules()
        {
            RuleFor(e => e.PoolSize).NotEmpty().WithMessage(TersusValidationMessage.EmptyPoolSize);
            RuleFor(e => e.PoolDepth).NotEmpty().WithMessage(TersusValidationMessage.EmptyPoolDepth);
            RuleFor(e => e.ChannelLength).NotEmpty().WithMessage(TersusValidationMessage.EmptyChannelLength);
            RuleFor(e => e.ChannelWidth).NotEmpty().WithMessage(TersusValidationMessage.EmptyChannelWidth);
            RuleFor(e => e.ChannelDepth).NotEmpty().WithMessage(TersusValidationMessage.EmptyChannelDepth);
            RuleFor(e => e.DistanceToPort).NotEmpty().WithMessage(TersusValidationMessage.EmptyDistanceToPort);

            RuleFor(e => e.WestBorder).NotEmpty().WithMessage(TersusValidationMessage.EmptyWestBorder);
            RuleFor(e => e.EastBorder).NotEmpty().WithMessage(TersusValidationMessage.EmptyEastBorder);
            RuleFor(e => e.NorthBorder).NotEmpty().WithMessage(TersusValidationMessage.EmptyNorthBorder);
            RuleFor(e => e.SouthBorder).NotEmpty().WithMessage(TersusValidationMessage.EmptySouthBorder);

            RuleFor(e => e.SbnpFacilities).Empty().WithMessage(TersusValidationMessage.FilledSbnpFacilities);

            RuleFor(e => e.Address).NotEmpty().WithMessage(TersusValidationMessage.EmptyAddress);
            RuleFor(e => e.ProjectAddress).NotEmpty().WithMessage(TersusValidationMessage.EmptyProjectAddress);
            RuleFor(e => e.DistanceFromProject).NotEmpty().WithMessage(TersusValidationMessage.EmptyDistanceFromProject);

            RuleFor(e => e.FkRegionId).NotEmpty().WithMessage(TersusValidationMessage.EmptyRegion);
            RuleFor(e => e.FkProjectRegionId).NotEmpty().WithMessage(TersusValidationMessage.EmptyProjectRegion);

            RuleFor(e => e.FkPortId).NotEmpty().WithMessage(TersusValidationMessage.EmptyPort);
            RuleFor(e => e.FkPortAuthorityId).NotEmpty().WithMessage(TersusValidationMessage.EmptyPortAuthority);
            RuleFor(e => e.FkNavigationDistrictId).NotEmpty().WithMessage(TersusValidationMessage.EmptyNavigationDistrict);
            RuleFor(e => e.FkCompanyId).NotEmpty().WithMessage(TersusValidationMessage.EmptyCompany);
            RuleFor(e => e.FkOwnerId).NotEmpty().WithMessage(TersusValidationMessage.EmptyCompany);

            RuleFor(e => e.TersusKblis).NotEmpty().WithMessage(TersusValidationMessage.EmptyKbli);
            RuleFor(e => e.TersusDocks).NotEmpty().WithMessage(TersusValidationMessage.EmptyDocks);
            RuleFor(e => e.WaterWorkAreas).NotEmpty().WithMessage(TersusValidationMessage.EmptyWaterWorkAreas);            
        }

        private void SetupDocumentRules(IList<TersusDocumentType> documentTypes)
        {
            RuleFor(e => e.Documents).NotEmpty().WithMessage(TersusValidationMessage.EmptyDocument);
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

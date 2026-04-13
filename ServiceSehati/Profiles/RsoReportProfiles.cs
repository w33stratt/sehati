using AutoMapper;
using Model.Layanan.RSO;
using Model.Layanan.RSO.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class RsoReportProfiles : Profile
    {
        public RsoReportProfiles()
        {
            CreateMap<Rso, RsoGeneratePermitRequestDto>();
        }
    }

    public class RsoDocumentReportProfile : Profile
    {
        public RsoDocumentReportProfile()
        {
            CreateMap<RsoDocument, ReportLayananDocumentDto>();
        }
    }

    public class RsoExpertReportProfile : Profile
    {
        public RsoExpertReportProfile()
        {
            CreateMap<RsoExpert, ReportRsoExpertDto>()
                .ForMember(dest => dest.Documents, opt => opt.MapFrom(src => src.Documents));

            CreateMap<RsoExpertDocument, ReportLayananDocumentDto>();
        }
    }
}

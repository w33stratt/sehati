using AutoMapper;
using Model.Layanan.TERSUS.PerpanjanganPembangunan;
using Model.Layanan.TERSUS.PerpanjanganPembangunan.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class PerpanjanganPembangunanTersusReportProfile : Profile
    {
        public PerpanjanganPembangunanTersusReportProfile()
        {
            CreateMap<PerpanjanganPembangunanTersus, PerpanjanganPembangunanTersusGeneratePermitRequestDto>();
        }
    }

    public class PerpanjanganPembangunanTersusDocumentReportProfile : Profile
    {
        public PerpanjanganPembangunanTersusDocumentReportProfile()
        {
            CreateMap<PerpanjanganPembangunanTersusDocument, ReportLayananDocumentDto>();
        }
    }
}

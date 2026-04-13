using AutoMapper;
using Model.Layanan.TUKS.PerpanjanganPembangunan;
using Model.Layanan.TUKS.PerpanjanganPembangunan.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class PerpanjanganPembangunanTuksReportProfile : Profile
    {
        public PerpanjanganPembangunanTuksReportProfile()
        {
            CreateMap<PerpanjanganPembangunanTuks, PerpanjanganPembangunanTuksGeneratePermitRequestDto>();
        }
    }

    public class PerpanjanganPembangunanTuksDocumentReportProfile : Profile
    {
        public PerpanjanganPembangunanTuksDocumentReportProfile()
        {
            CreateMap<PerpanjanganPembangunanTuksDocument, ReportLayananDocumentDto>();
        }
    }
}

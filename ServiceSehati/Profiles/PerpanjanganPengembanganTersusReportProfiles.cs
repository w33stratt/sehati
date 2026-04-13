using AutoMapper;
using Model.Layanan.TERSUS.PerpanjanganPengembangan;
using Model.Layanan.TERSUS.PerpanjanganPengembangan.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class PerpanjanganPengembanganTersusReportProfile : Profile
    {
        public PerpanjanganPengembanganTersusReportProfile()
        {
            CreateMap<PerpanjanganPengembanganTersus, PerpanjanganPengembanganTersusGeneratePermitRequestDto>();
        }
    }

    public class PerpanjanganPengembanganTersusDocumentReportProfile : Profile
    {
        public PerpanjanganPengembanganTersusDocumentReportProfile()
        {
            CreateMap<PerpanjanganPengembanganTersusDocument, ReportLayananDocumentDto>();
        }
    }
}

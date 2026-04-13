using AutoMapper;
using Model.Layanan.TUKS.PerpanjanganPengembangan;
using Model.Layanan.TUKS.PerpanjanganPengembangan.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class PerpanjanganPengembanganTuksReportProfile : Profile
    {
        public PerpanjanganPengembanganTuksReportProfile()
        {
            CreateMap<PerpanjanganPengembanganTuks, PerpanjanganPengembanganTuksGeneratePermitRequestDto>();
        }
    }

    public class PerpanjanganPengembanganTuksDocumentReportProfile : Profile
    {
        public PerpanjanganPengembanganTuksDocumentReportProfile()
        {
            CreateMap<PerpanjanganPengembanganTuksDocument, ReportLayananDocumentDto>();
        }
    }
}

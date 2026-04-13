using AutoMapper;
using Model.Layanan.TUKS.PerpanjanganPengembangan;
using Model.Layanan.TUKS.PerpanjanganPengembangan.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class BeritaAcaraPerpanjanganPengembanganTuksReportProfile : Profile
    {
        public BeritaAcaraPerpanjanganPengembanganTuksReportProfile()
        {
            CreateMap<BeritaAcaraPerpanjanganPengembanganTuks, PerpanjanganPengembanganTuksGenerateBeritaAcaraRequestDto>();
        }
    }

    public class BeritaAcaraPerpanjanganPengembanganTuksDocumentReportProfile : Profile
    {
        public BeritaAcaraPerpanjanganPengembanganTuksDocumentReportProfile()
        {
            CreateMap<BeritaAcaraPerpanjanganPengembanganTuksDocument, ReportLayananDocumentDto>();
        }
    }

    public class BeritaAcaraPerpanjanganPengembanganTuksAuditorReportProfile : Profile
    {
        public BeritaAcaraPerpanjanganPengembanganTuksAuditorReportProfile()
        {
            CreateMap<BeritaAcaraPerpanjanganPengembanganTuksAuditor, ReportAuditorDto>();
        }
    }
}

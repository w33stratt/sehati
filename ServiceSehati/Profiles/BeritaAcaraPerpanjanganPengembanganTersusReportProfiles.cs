using AutoMapper;
using Model.Layanan.TERSUS.PerpanjanganPengembangan;
using Model.Layanan.TERSUS.PerpanjanganPengembangan.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class BeritaAcaraPerpanjanganPengembanganTersusReportProfile : Profile
    {
        public BeritaAcaraPerpanjanganPengembanganTersusReportProfile()
        {
            CreateMap<BeritaAcaraPerpanjanganPengembanganTersus, PerpanjanganPengembanganTersusGenerateBeritaAcaraRequestDto>();
        }
    }

    public class BeritaAcaraPerpanjanganPengembanganTersusDocumentReportProfile : Profile
    {
        public BeritaAcaraPerpanjanganPengembanganTersusDocumentReportProfile()
        {
            CreateMap<BeritaAcaraPerpanjanganPengembanganTersusDocument, ReportLayananDocumentDto>();
        }
    }

    public class BeritaAcaraPerpanjanganPengembanganTersusAuditorReportProfile : Profile
    {
        public BeritaAcaraPerpanjanganPengembanganTersusAuditorReportProfile()
        {
            CreateMap<BeritaAcaraPerpanjanganPengembanganTersusAuditor, ReportAuditorDto>();
        }
    }
}

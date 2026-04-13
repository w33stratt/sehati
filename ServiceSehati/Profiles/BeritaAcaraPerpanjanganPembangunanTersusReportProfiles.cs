using AutoMapper;
using Model.Layanan.TERSUS.PerpanjanganPembangunan;
using Model.Layanan.TERSUS.PerpanjanganPembangunan.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class BeritaAcaraPerpanjanganPembangunanTersusReportProfile : Profile
    {
        public BeritaAcaraPerpanjanganPembangunanTersusReportProfile()
        {
            CreateMap<BeritaAcaraPerpanjanganPembangunanTersus, PerpanjanganPembangunanTersusGenerateBeritaAcaraRequestDto>();
        }
    }

    public class BeritaAcaraPerpanjanganPembangunanTersusDocumentReportProfile : Profile
    {
        public BeritaAcaraPerpanjanganPembangunanTersusDocumentReportProfile()
        {
            CreateMap<BeritaAcaraPerpanjanganPembangunanTersusDocument, ReportLayananDocumentDto>();
        }
    }

    public class BeritaAcaraPerpanjanganPembangunanTersusAuditorReportProfile : Profile
    {
        public BeritaAcaraPerpanjanganPembangunanTersusAuditorReportProfile()
        {
            CreateMap<BeritaAcaraPerpanjanganPembangunanTersusAuditor, ReportAuditorDto>();
        }
    }
}

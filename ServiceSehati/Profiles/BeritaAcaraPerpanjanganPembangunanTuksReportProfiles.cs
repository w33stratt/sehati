using AutoMapper;
using Model.Layanan.TUKS.PerpanjanganPembangunan;
using Model.Layanan.TUKS.PerpanjanganPembangunan.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class BeritaAcaraPerpanjanganPembangunanTuksReportProfile : Profile
    {
        public BeritaAcaraPerpanjanganPembangunanTuksReportProfile()
        {
            CreateMap<BeritaAcaraPerpanjanganPembangunanTuks, PerpanjanganPembangunanTuksGenerateBeritaAcaraRequestDto>();
        }
    }

    public class BeritaAcaraPerpanjanganPembangunanTuksDocumentReportProfile : Profile
    {
        public BeritaAcaraPerpanjanganPembangunanTuksDocumentReportProfile()
        {
            CreateMap<BeritaAcaraPerpanjanganPembangunanTuksDocument, ReportLayananDocumentDto>();
        }
    }

    public class BeritaAcaraPerpanjanganPembangunanTuksAuditorReportProfile : Profile
    {
        public BeritaAcaraPerpanjanganPembangunanTuksAuditorReportProfile()
        {
            CreateMap<BeritaAcaraPerpanjanganPembangunanTuksAuditor, ReportAuditorDto>();
        }
    }
}

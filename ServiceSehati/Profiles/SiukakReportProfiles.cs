using AutoMapper;
using Model.Layanan.Siukak;
using Model.Layanan.Siukak.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class SiukakReportProfile : Profile
    {
        public SiukakReportProfile()
        {
            CreateMap<Siukak, SiukakGeneratePermitRequestDto>();
        }
    }

    public class SiukakDocumentReportProfile : Profile
    {
        public SiukakDocumentReportProfile()
        {
            CreateMap<SiukakDocument, ReportLayananDocumentDto>();
        }
    }
}

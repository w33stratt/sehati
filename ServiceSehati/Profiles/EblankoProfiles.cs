using AutoMapper;
using Model.Layanan.EBLANKO;
using Model.Layanan.EBLANKO.Dto;
using Model.Report;

namespace ServiceSehati.Profiles;

public class EblankoReportProfiles : Profile
{
    public EblankoReportProfiles()
    {
        CreateMap<Eblanko, EblankoGeneratePermitRequestDto>();
    }
}

public class EblankoDocumentReportProfile : Profile
{
    public EblankoDocumentReportProfile()
    {
        CreateMap<EblankoDocument, ReportLayananDocumentDto>();
    }
}

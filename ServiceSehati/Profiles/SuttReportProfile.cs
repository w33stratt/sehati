using AutoMapper;
using Model.Layanan.Sutt;
using Model.Layanan.Sutt.Dto;
using Model.Report;
using System.Linq;

namespace ServiceSehati.Profiles
{
    public class SuttReportProfile : Profile
    {
        public SuttReportProfile()
        {
            CreateMap<Sutt, SuttGeneratePermitRequestDto>()
                .ForMember(dto => dto.Auditors, opt => opt.MapFrom(src => src.Auditors.Select(x => x.Auditor).ToList()))
            ;

            CreateMap<SuttLocation, ReportAreaDto>();
            CreateMap<SuttProtection, ReportDescriptionDto>();
        }
    }

}

using AutoMapper;
using Model.Layanan.PembongkaranInstalasiPerairan;
using Model.Layanan.PembongkaranInstalasiPerairan.Dto;
using Model.Report;
using System.Linq;

namespace ServiceSehati.Profiles
{
    public class PembongkaranInstalasiPerairanReportProfile : Profile
    {
        public PembongkaranInstalasiPerairanReportProfile()
        {
            CreateMap<PembongkaranInstalasiPerairan, PembongkaranInstalasiPerairanGeneratePermitRequestDto>()
                .ForMember(dto => dto.Auditors, opt => opt.MapFrom(src => src.Auditors.Select(x => x.Auditor).ToList()))
            ;

            CreateMap<PembongkaranInstalasiPerairanLocation, ReportAreaDto>();
            CreateMap<PembongkaranInstalasiPerairanProtection, ReportDescriptionDto>();
        }
    }

}

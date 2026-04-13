using AutoMapper;
using Model.Layanan.PembangunanInstalasiPerairan;
using Model.Layanan.PembangunanInstalasiPerairan.Dto;
using Model.Report;
using System.Linq;

namespace ServiceSehati.Profiles
{
    public class PembangunanInstalasiPerairanReportProfile : Profile
    {
        public PembangunanInstalasiPerairanReportProfile()
        {
            CreateMap<PembangunanInstalasiPerairan, PembangunanInstalasiPerairanGeneratePermitRequestDto>()
                .ForMember(dto => dto.Auditors, opt => opt.MapFrom(src => src.Auditors.Select(x => x.Auditor).ToList()))
            ;

            CreateMap<PembangunanInstalasiPerairanBuildingLocation, ReportAreaDto>();
            CreateMap<PembangunanInstalasiPerairanInstallationLocation, ReportAreaDto>();
            CreateMap<PembangunanInstalasiPerairanProtection, ReportDescriptionDto>();
            CreateMap<PembangunanInstalasiPerairanOtherProtection, ReportDescriptionDto>();
        }
    }

}

using AutoMapper;
using Model.Layanan.PemanfaatanInstalasiPerairan;
using Model.Layanan.PemanfaatanInstalasiPerairan.Dto;
using System.Linq;

namespace ServiceSehati.Profiles
{
    public class PemanfaatanInstalasiPerairanReportProfile : Profile
    {
        public PemanfaatanInstalasiPerairanReportProfile()
        {
            CreateMap<PemanfaatanInstalasiPerairan, PemanfaatanInstalasiPerairanGeneratePermitRequestDto>()
                .ForMember(dto => dto.Auditors, opt => opt.MapFrom(src => src.Auditors.Select(x => x.Auditor).ToList()))
            ;
        }
    }

}

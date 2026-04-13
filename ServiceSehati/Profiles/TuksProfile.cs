using AutoMapper;
using Model.Report;
using System.Linq;
using Model.Layanan.TUKS.Base;

namespace ServiceSehati.Profiles
{
    public class ReportTuksDtoProfile : Profile
    {
        public ReportTuksDtoProfile()
        {
            CreateMap<Tuks, ReportTuksDto>()
                .ForMember(dto => dto.Docks, opt => opt.MapFrom(src => src.TuksDocks.Select(x => x.Dock).ToList()))
                .ForMember(dto => dto.Kblis, opt => opt.MapFrom(src => src.TuksKblis.Select(x => x.Kbli).ToList()));
        }
    }

    public class ReportTuksDocumentDtoProfile : Profile
    {
        public ReportTuksDocumentDtoProfile()
        {
            CreateMap<TuksDocument, ReportLayananDocumentDto>();
        }
    }
}

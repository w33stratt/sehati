using AutoMapper;
using Model.Report;
using System.Linq;
using Model.Layanan.TERSUS.Base;
using Model.Layanan.TUKS.Base;

namespace ServiceSehati.Profiles
{
    public class ReportTersusDtoProfile : Profile
    {
        public ReportTersusDtoProfile()
        {
            CreateMap<Tersus, ReportTersusDto>()
                .ForMember(dto => dto.Docks, opt => opt.MapFrom(src => src.TersusDocks.Select(x => x.Dock).ToList()))
                .ForMember(dto => dto.Kblis, opt => opt.MapFrom(src => src.TersusKblis.Select(x => x.Kbli).ToList()));
        }
    }

    public class ReportTersusDocumentDtoProfile : Profile
    {
        public ReportTersusDocumentDtoProfile()
        {
            CreateMap<TersusDocument, ReportLayananDocumentDto>();
        }
    }  
}

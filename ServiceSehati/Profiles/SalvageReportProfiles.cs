using AutoMapper;
using Model;
using Model.Layanan.Salvage;
using Model.Layanan.Salvage.Dto;
using Model.Report;
using System.Linq;

namespace ServiceSehati.Profiles
{
	public class SalvageReportProfiles : Profile
	{
		public SalvageReportProfiles()
		{
			CreateMap<Salvage, SalvageGeneratePermitRequestDto>()
                .ForMember(dto => dto.Auditors, opt => opt.MapFrom(src => src.Auditors.Select(x => x.Auditor).ToList()));
        }
	}

	public class SalvageDocumentReportProfile : Profile
	{
		public SalvageDocumentReportProfile()
		{
			CreateMap<SalvageDocument, ReportLayananDocumentDto>();
		}
	}	
}

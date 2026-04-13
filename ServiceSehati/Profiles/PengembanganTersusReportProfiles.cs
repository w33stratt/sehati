using AutoMapper;
using Model.Layanan.TERSUS.Pengembangan;
using Model.Layanan.TERSUS.Pengembangan.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class PengembanganTersusReportProfile : Profile
	{
		public PengembanganTersusReportProfile()
		{
			CreateMap<PengembanganTersus, PengembanganTersusGeneratePermitRequestDto>();
		}
	}

	public class PengembanganTersusDocumentReportProfile : Profile
	{
		public PengembanganTersusDocumentReportProfile()
		{
			CreateMap<PengembanganTersusDocument, ReportLayananDocumentDto>();
		}
	}	
}

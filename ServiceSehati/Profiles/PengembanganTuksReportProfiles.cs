using AutoMapper;
using Model.Layanan.TUKS.Pengembangan;
using Model.Layanan.TUKS.Pengembangan.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class PengembanganTuksReportProfile : Profile
	{
		public PengembanganTuksReportProfile()
		{
			CreateMap<PengembanganTuks, PengembanganTuksGeneratePermitRequestDto>();
		}
	}

	public class PengembanganTuksDocumentReportProfile : Profile
	{
		public PengembanganTuksDocumentReportProfile()
		{
			CreateMap<PengembanganTuksDocument, ReportLayananDocumentDto>();
		}
	}	
}

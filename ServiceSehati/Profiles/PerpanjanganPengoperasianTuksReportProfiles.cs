using AutoMapper;
using Model.Layanan.TUKS.PerpanjanganPengoperasian;
using Model.Layanan.TUKS.PerpanjanganPengoperasian.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class PerpanjanganPengoperasianTuksReportProfile : Profile
	{
		public PerpanjanganPengoperasianTuksReportProfile()
		{
			CreateMap<PerpanjanganPengoperasianTuks, PerpanjanganPengoperasianTuksGeneratePermitRequestDto>();
		}
	}

	public class PerpanjanganPengoperasianTuksDocumentReportProfile : Profile
	{
		public PerpanjanganPengoperasianTuksDocumentReportProfile()
		{
			CreateMap<PerpanjanganPengoperasianTuksDocument, ReportLayananDocumentDto>();
		}
	}	
}

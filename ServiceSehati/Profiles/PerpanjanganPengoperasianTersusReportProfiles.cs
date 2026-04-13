using AutoMapper;
using Model.Layanan.TERSUS.PerpanjanganPengoperasian;
using Model.Layanan.TERSUS.PerpanjanganPengoperasian.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class PerpanjanganPengoperasianTersusReportProfile : Profile
	{
		public PerpanjanganPengoperasianTersusReportProfile()
		{
			CreateMap<PerpanjanganPengoperasianTersus, PerpanjanganPengoperasianTersusGeneratePermitRequestDto>();
		}
	}

	public class PerpanjanganPengoperasianTersusDocumentReportProfile : Profile
	{
		public PerpanjanganPengoperasianTersusDocumentReportProfile()
		{
			CreateMap<PerpanjanganPengoperasianTersusDocument, ReportLayananDocumentDto>();
		}
	}	
}

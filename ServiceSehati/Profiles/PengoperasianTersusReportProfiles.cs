using AutoMapper;
using Model.Layanan.TERSUS.Pengoperasian;
using Model.Layanan.TERSUS.Pengoperasian.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class PengoperasianTersusReportProfile : Profile
	{
		public PengoperasianTersusReportProfile()
		{
			CreateMap<PengoperasianTersus, PengoperasianTersusGeneratePermitRequestDto>();
		}
	}

	public class PengoperasianTersusDocumentReportProfile : Profile
	{
		public PengoperasianTersusDocumentReportProfile()
		{
			CreateMap<PengoperasianTersusDocument, ReportLayananDocumentDto>();
		}
	}	
}

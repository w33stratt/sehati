using AutoMapper;
using Model.Layanan.TERSUS.Pembangunan;
using Model.Layanan.TERSUS.Pembangunan.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class PembangunanTersusReportProfile : Profile
	{
		public PembangunanTersusReportProfile()
		{
			CreateMap<PembangunanTersus, PembangunanTersusGeneratePermitRequestDto>();
		}
	}

	public class PembangunanTersusDocumentReportProfile : Profile
	{
		public PembangunanTersusDocumentReportProfile()
		{
			CreateMap<PembangunanTersusDocument, ReportLayananDocumentDto>();
		}
	}	
}

using AutoMapper;
using Model.Layanan.TUKS.Pembangunan;
using Model.Layanan.TUKS.Pembangunan.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class PembangunanTuksReportProfile : Profile
	{
		public PembangunanTuksReportProfile()
		{
			CreateMap<PembangunanTuks, PembangunanTuksGeneratePermitRequestDto>();
		}
	}

	public class PembangunanTuksDocumentReportProfile : Profile
	{
		public PembangunanTuksDocumentReportProfile()
		{
			CreateMap<PembangunanTuksDocument, ReportLayananDocumentDto>();
		}
	}	
}

using AutoMapper;
using Model.Layanan.TUKS.Pengoperasian;
using Model.Layanan.TUKS.Pengoperasian.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class PengoperasianTuksReportProfile : Profile
	{
		public PengoperasianTuksReportProfile()
		{
			CreateMap<PengoperasianTuks, PengoperasianTuksGeneratePermitRequestDto>();
		}
	}

	public class PengoperasianTuksDocumentReportProfile : Profile
	{
		public PengoperasianTuksDocumentReportProfile()
		{
			CreateMap<PengoperasianTuksDocument, ReportLayananDocumentDto>();
		}
	}	
}

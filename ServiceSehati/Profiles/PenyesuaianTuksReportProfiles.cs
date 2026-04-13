using AutoMapper;
using Model.Layanan.TUKS.Penyesuaian;
using Model.Layanan.TUKS.Penyesuaian.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class PenyesuaianTuksReportProfile : Profile
	{
		public PenyesuaianTuksReportProfile()
		{
			CreateMap<PenyesuaianTuks, PenyesuaianTuksGeneratePermitRequestDto>();
		}
	}

	public class PenyesuaianTuksDocumentReportProfile : Profile
	{
		public PenyesuaianTuksDocumentReportProfile()
		{
			CreateMap<PenyesuaianTuksDocument, ReportLayananDocumentDto>();
		}
	}	
}

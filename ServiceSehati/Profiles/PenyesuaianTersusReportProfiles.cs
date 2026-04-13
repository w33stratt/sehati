using AutoMapper;
using Model.Layanan.TERSUS.Penyesuaian;
using Model.Layanan.TERSUS.Penyesuaian.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class PenyesuaianTersusReportProfile : Profile
	{
		public PenyesuaianTersusReportProfile()
		{
			CreateMap<PenyesuaianTersus, PenyesuaianTersusGeneratePermitRequestDto>();
		}
	}

	public class PenyesuaianTersusDocumentReportProfile : Profile
	{
		public PenyesuaianTersusDocumentReportProfile()
		{
			CreateMap<PenyesuaianTersusDocument, ReportLayananDocumentDto>();
		}
	}	
}

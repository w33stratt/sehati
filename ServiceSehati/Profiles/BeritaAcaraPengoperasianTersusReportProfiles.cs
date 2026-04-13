using AutoMapper;
using Model.Layanan.TERSUS.Pengoperasian;
using Model.Layanan.TERSUS.Pengoperasian.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class BeritaAcaraPengoperasianTersusReportProfile : Profile
	{
		public BeritaAcaraPengoperasianTersusReportProfile()
		{
			CreateMap<BeritaAcaraPengoperasianTersus, PengoperasianTersusGenerateBeritaAcaraRequestDto>();
		}
	}

	public class BeritaAcaraPengoperasianTersusDocumentReportProfile : Profile
	{
		public BeritaAcaraPengoperasianTersusDocumentReportProfile()
		{
			CreateMap<BeritaAcaraPengoperasianTersusDocument, ReportLayananDocumentDto>();
		}
	}

	public class BeritaAcaraPengoperasianTersusAuditorReportProfile : Profile
	{
		public BeritaAcaraPengoperasianTersusAuditorReportProfile()
		{
			CreateMap<BeritaAcaraPengoperasianTersusAuditor, ReportAuditorDto>();
		}
	}
}

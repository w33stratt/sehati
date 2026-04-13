using AutoMapper;
using Model.Layanan.TERSUS.Pembangunan;
using Model.Layanan.TERSUS.Pembangunan.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class BeritaAcaraPembangunanTersusReportProfile : Profile
	{
		public BeritaAcaraPembangunanTersusReportProfile()
		{
			CreateMap<BeritaAcaraPembangunanTersus, PembangunanTersusGenerateBeritaAcaraRequestDto>();
		}
	}

	public class BeritaAcaraPembangunanTersusDocumentReportProfile : Profile
	{
		public BeritaAcaraPembangunanTersusDocumentReportProfile()
		{
			CreateMap<BeritaAcaraPembangunanTersusDocument, ReportLayananDocumentDto>();
		}
	}

	public class BeritaAcaraPembangunanTersusAuditorReportProfile : Profile
	{
		public BeritaAcaraPembangunanTersusAuditorReportProfile()
		{
			CreateMap<BeritaAcaraPembangunanTersusAuditor, ReportAuditorDto>();
		}
	}
}

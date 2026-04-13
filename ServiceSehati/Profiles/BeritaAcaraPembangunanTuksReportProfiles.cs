using AutoMapper;
using Model.Layanan.TUKS.Pembangunan;
using Model.Layanan.TUKS.Pembangunan.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class BeritaAcaraPembangunanTuksReportProfile : Profile
	{
		public BeritaAcaraPembangunanTuksReportProfile()
		{
			CreateMap<BeritaAcaraPembangunanTuks, PembangunanTuksGenerateBeritaAcaraRequestDto>();
		}
	}

	public class BeritaAcaraPembangunanTuksDocumentReportProfile : Profile
	{
		public BeritaAcaraPembangunanTuksDocumentReportProfile()
		{
			CreateMap<BeritaAcaraPembangunanTuksDocument, ReportLayananDocumentDto>();
		}
	}

	public class BeritaAcaraPembangunanTuksAuditorReportProfile : Profile
	{
		public BeritaAcaraPembangunanTuksAuditorReportProfile()
		{
			CreateMap<BeritaAcaraPembangunanTuksAuditor, ReportAuditorDto>();
		}
	}
}

using AutoMapper;
using Model.Layanan.TUKS.Pengoperasian;
using Model.Layanan.TUKS.Pengoperasian.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class BeritaAcaraPengoperasianTuksReportProfile : Profile
	{
		public BeritaAcaraPengoperasianTuksReportProfile()
		{
			CreateMap<BeritaAcaraPengoperasianTuks, PengoperasianTuksGenerateBeritaAcaraRequestDto>();
		}
	}

	public class BeritaAcaraPengoperasianTuksDocumentReportProfile : Profile
	{
		public BeritaAcaraPengoperasianTuksDocumentReportProfile()
		{
			CreateMap<BeritaAcaraPengoperasianTuksDocument, ReportLayananDocumentDto>();
		}
	}

	public class BeritaAcaraPengoperasianTuksAuditorReportProfile : Profile
	{
		public BeritaAcaraPengoperasianTuksAuditorReportProfile()
		{
			CreateMap<BeritaAcaraPengoperasianTuksAuditor, ReportAuditorDto>();
		}
	}
}

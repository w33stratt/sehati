using AutoMapper;
using Model.Layanan.TUKS.Pengembangan;
using Model.Layanan.TUKS.Pengembangan.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class BeritaAcaraPengembanganTuksReportProfile : Profile
	{
		public BeritaAcaraPengembanganTuksReportProfile()
		{
			CreateMap<BeritaAcaraPengembanganTuks, PengembanganTuksGenerateBeritaAcaraRequestDto>();
		}
	}

	public class BeritaAcaraPengembanganTuksDocumentReportProfile : Profile
	{
		public BeritaAcaraPengembanganTuksDocumentReportProfile()
		{
			CreateMap<BeritaAcaraPengembanganTuksDocument, ReportLayananDocumentDto>();
		}
	}

	public class BeritaAcaraPengembanganTuksAuditorReportProfile : Profile
	{
		public BeritaAcaraPengembanganTuksAuditorReportProfile()
		{
			CreateMap<BeritaAcaraPengembanganTuksAuditor, ReportAuditorDto>();
		}
	}
}

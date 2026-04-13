using AutoMapper;
using Model.Layanan.TERSUS.Pengembangan;
using Model.Layanan.TERSUS.Pengembangan.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class BeritaAcaraPengembanganTersusReportProfile : Profile
	{
		public BeritaAcaraPengembanganTersusReportProfile()
		{
			CreateMap<BeritaAcaraPengembanganTersus, PengembanganTersusGenerateBeritaAcaraRequestDto>();
		}
	}

	public class BeritaAcaraPengembanganTersusDocumentReportProfile : Profile
	{
		public BeritaAcaraPengembanganTersusDocumentReportProfile()
		{
			CreateMap<BeritaAcaraPengembanganTersusDocument, ReportLayananDocumentDto>();
		}
	}

	public class BeritaAcaraPengembanganTersusAuditorReportProfile : Profile
	{
		public BeritaAcaraPengembanganTersusAuditorReportProfile()
		{
			CreateMap<BeritaAcaraPengembanganTersusAuditor, ReportAuditorDto>();
		}
	}
}

using AutoMapper;
using Model.Layanan.TUKS.PerpanjanganPengoperasian;
using Model.Layanan.TUKS.PerpanjanganPengoperasian.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class BeritaAcaraPerpanjanganPengoperasianTuksReportProfile : Profile
	{
		public BeritaAcaraPerpanjanganPengoperasianTuksReportProfile()
		{
			CreateMap<BeritaAcaraPerpanjanganPengoperasianTuks, PerpanjanganPengoperasianTuksGenerateBeritaAcaraRequestDto>();
		}
	}

	public class BeritaAcaraPerpanjanganPengoperasianTuksDocumentReportProfile : Profile
	{
		public BeritaAcaraPerpanjanganPengoperasianTuksDocumentReportProfile()
		{
			CreateMap<BeritaAcaraPerpanjanganPengoperasianTuksDocument, ReportLayananDocumentDto>();
		}
	}

	public class BeritaAcaraPerpanjanganPengoperasianTuksAuditorReportProfile : Profile
	{
		public BeritaAcaraPerpanjanganPengoperasianTuksAuditorReportProfile()
		{
			CreateMap<BeritaAcaraPerpanjanganPengoperasianTuksAuditor, ReportAuditorDto>();
		}
	}
}

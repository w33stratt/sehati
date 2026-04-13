using AutoMapper;
using Model.Layanan.TERSUS.PerpanjanganPengoperasian;
using Model.Layanan.TERSUS.PerpanjanganPengoperasian.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class BeritaAcaraPerpanjanganPengoperasianTersusReportProfile : Profile
	{
		public BeritaAcaraPerpanjanganPengoperasianTersusReportProfile()
		{
			CreateMap<BeritaAcaraPerpanjanganPengoperasianTersus, PerpanjanganPengoperasianTersusGenerateBeritaAcaraRequestDto>();
		}
	}

	public class BeritaAcaraPerpanjanganPengoperasianTersusDocumentReportProfile : Profile
	{
		public BeritaAcaraPerpanjanganPengoperasianTersusDocumentReportProfile()
		{
			CreateMap<BeritaAcaraPerpanjanganPengoperasianTersusDocument, ReportLayananDocumentDto>();
		}
	}

	public class BeritaAcaraPerpanjanganPengoperasianTersusAuditorReportProfile : Profile
	{
		public BeritaAcaraPerpanjanganPengoperasianTersusAuditorReportProfile()
		{
			CreateMap<BeritaAcaraPerpanjanganPengoperasianTersusAuditor, ReportAuditorDto>();
		}
	}
}

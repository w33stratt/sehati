using AutoMapper;
using Model.Layanan.TERSUS.Penyesuaian;
using Model.Layanan.TERSUS.Penyesuaian.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class BeritaAcaraPenyesuaianTersusReportProfile : Profile
	{
		public BeritaAcaraPenyesuaianTersusReportProfile()
		{
			CreateMap<BeritaAcaraPenyesuaianTersus, PenyesuaianTersusGenerateBeritaAcaraRequestDto>();
		}
	}

	public class BeritaAcaraPenyesuaianTersusDocumentReportProfile : Profile
	{
		public BeritaAcaraPenyesuaianTersusDocumentReportProfile()
		{
			CreateMap<BeritaAcaraPenyesuaianTersusDocument, ReportLayananDocumentDto>();
		}
	}

	public class BeritaAcaraPenyesuaianTersusAuditorReportProfile : Profile
	{
		public BeritaAcaraPenyesuaianTersusAuditorReportProfile()
		{
			CreateMap<BeritaAcaraPenyesuaianTersusAuditor, ReportAuditorDto>();
		}
	}
}

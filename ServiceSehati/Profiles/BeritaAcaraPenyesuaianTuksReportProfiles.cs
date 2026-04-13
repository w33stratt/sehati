using AutoMapper;
using Model.Layanan.TUKS.Penyesuaian;
using Model.Layanan.TUKS.Penyesuaian.Dto;
using Model.Report;

namespace ServiceSehati.Profiles
{
    public class BeritaAcaraPenyesuaianTuksReportProfile : Profile
	{
		public BeritaAcaraPenyesuaianTuksReportProfile()
		{
			CreateMap<BeritaAcaraPenyesuaianTuks, PenyesuaianTuksGenerateBeritaAcaraRequestDto>();
		}
	}

	public class BeritaAcaraPenyesuaianTuksDocumentReportProfile : Profile
	{
		public BeritaAcaraPenyesuaianTuksDocumentReportProfile()
		{
			CreateMap<BeritaAcaraPenyesuaianTuksDocument, ReportLayananDocumentDto>();
		}
	}

	public class BeritaAcaraPenyesuaianTuksAuditorReportProfile : Profile
	{
		public BeritaAcaraPenyesuaianTuksAuditorReportProfile()
		{
			CreateMap<BeritaAcaraPenyesuaianTuksAuditor, ReportAuditorDto>();
		}
	}
}

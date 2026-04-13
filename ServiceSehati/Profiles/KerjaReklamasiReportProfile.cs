using AutoMapper;
using Model;
using Model.Layanan.KerjaReklamasi;
using Model.Layanan.KerjaReklamasi.Dto;
using Model.Report;
using System.Linq;

// # reklamasi (profiles)
namespace ServiceSehati.Profiles
{
    public class KerjaReklamasiReportProfile : Profile
    {
        public KerjaReklamasiReportProfile()
        {
            CreateMap<KerjaReklamasi, KerjaReklamasiGeneratePermitRequestDto>()
                .ForMember(dto => dto.Auditors, opt => opt.MapFrom(src => src.Auditors.Select(x => x.Auditor).ToList()));

            CreateMap<KerjaReklamasiRegions, ReportRegionDescriptionDto>();
        }
    }

    public class KerjaReklamasiDocumentReportProfile : Profile
    {
        public KerjaReklamasiDocumentReportProfile()
        {
            CreateMap<KerjaReklamasiDocument, ReportLayananDocumentDto>();
        }
    }

    public class KerjaReklamasiActivityReportProfile : Profile
    {
        public KerjaReklamasiActivityReportProfile()
        {
            CreateMap<KerjaReklamasiActivity, ReportKerukActivityDto>();
        }
    }

    public class KerjaReklamasiSpecificationReportProfile : Profile
    {
        public KerjaReklamasiSpecificationReportProfile()
        {
            CreateMap<KerjaReklamasiSpecification, ReportKerukSpecificationDto>();
        }
    }

    public class KerjaReklamasiLocationReportProfile : Profile
    {
        public KerjaReklamasiLocationReportProfile()
        {
            CreateMap<KerjaReklamasiLocation, ReportLocationCoordinateDto>();
        }
    }
    public class KerjaReklamasiAreaReportProfile : Profile
    {
        public KerjaReklamasiAreaReportProfile()
        {
            CreateMap<KerjaReklamasiArea, ReportAreaDto>();
        }
    }

    public class KerjaReklamasiEquipmentReportProfile : Profile
    {
        public KerjaReklamasiEquipmentReportProfile()
        {
            CreateMap<KerjaReklamasiEquipment, ReportKerukEquipmentDto>();
        }
    }
}

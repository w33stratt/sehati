using AutoMapper;
using Model;
using Model.Layanan.KerjaKeruk;
using Model.Layanan.KerjaKerukReklamasi;
using Model.Layanan.KerjaKerukReklamasi.Dto;
using Model.Report;
using System.Linq;

namespace ServiceSehati.Profiles
{
    public class KerjaKerukReklamasiReportProfile : Profile
    {
        public KerjaKerukReklamasiReportProfile()
        {
            CreateMap<KerjaKerukReklamasi, KerjaKerukReklamasiGeneratePermitRequestDto>()
                .ForMember(dto => dto.Auditors, opt => opt.MapFrom(src => src.Auditors.Select(x => x.Auditor).ToList()));

            CreateMap<KerjaKerukReklamasiKerukRegion, ReportRegionDescriptionDto>();
            CreateMap<KerjaKerukReklamasiReklamasiRegion, ReportRegionDescriptionDto>();
        }
    }

    public class KerjaKerukReklamasiDocumentReportProfile : Profile
    {
        public KerjaKerukReklamasiDocumentReportProfile()
        {
            CreateMap<KerjaKerukReklamasiDocument, ReportLayananDocumentDto>();
        }
    }

    public class KerjaKerukReklamasiActivityReportProfile : Profile
    {
        public KerjaKerukReklamasiActivityReportProfile()
        {
            CreateMap<KerjaKerukReklamasiActivity, ReportKerukActivityDto>();
        }
    }

    public class KerjaKerukReklamasiSpecificationReportProfile : Profile
    {
        public KerjaKerukReklamasiSpecificationReportProfile()
        {
            CreateMap<KerjaKerukReklamasiSpecification, ReportKerukSpecificationDto>();
        }
    }

    public class KerjaKerukReklamasiLocationReportProfile : Profile
    {
        public KerjaKerukReklamasiLocationReportProfile()
        {
            CreateMap<KerjaKerukReklamasiLocation, ReportLocationCoordinateDto>();
        }
    }
    public class KerjaKerukReklamasiAreaReportProfile : Profile
    {
        public KerjaKerukReklamasiAreaReportProfile()
        {
            CreateMap<KerjaKerukReklamasiArea, ReportAreaDto>();
        }
    }

    public class KerjaKerukReklamasiEquipmentReportProfile : Profile
    {
        public KerjaKerukReklamasiEquipmentReportProfile()
        {
            CreateMap<KerjaKerukReklamasiKerukEquipment, ReportKerukEquipmentDto>();
            CreateMap<KerjaKerukReklamasiReklamasiEquipment, ReportKerukEquipmentDto>();
        }
    }
}

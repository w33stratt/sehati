using AutoMapper;
using Model;
using Model.Layanan.KerjaKeruk;
using Model.Layanan.KerjaKeruk.Dto;
using Model.Layanan.KerjaReklamasi;
using Model.Report;
using System;
using System.Linq;
using System.Runtime.Serialization;

namespace ServiceSehati.Profiles
{
    public class KerjaKerukReportProfile : Profile
    {
        public KerjaKerukReportProfile()
        {
            CreateMap<KerjaKeruk, KerjaKerukGeneratePermitRequestDto>()
                .ForMember(dto => dto.Auditors, opt => opt.MapFrom(src => src.Auditors.Select(x => x.Auditor).ToList()));

            CreateMap<KerjaKerukRegion, ReportRegionDescriptionDto>();
        }
    }

    public class KerjaKerukDocumentReportProfile : Profile
	{
		public KerjaKerukDocumentReportProfile()
		{
			CreateMap<KerjaKerukDocument, ReportLayananDocumentDto>();
		}
	}

    public class KerjaKerukActivityReportProfile : Profile
    {
        public KerjaKerukActivityReportProfile()
        {
            CreateMap<KerjaKerukActivity, ReportKerukActivityDto>();
        }
    }

    public class KerjaKerukSpecificationReportProfile : Profile
    {
        public KerjaKerukSpecificationReportProfile()
        {
            CreateMap<KerjaKerukSpecification, ReportKerukSpecificationDto>();
        }
    }

    public class KerjaKerukLocationReportProfile : Profile
    {
        public KerjaKerukLocationReportProfile()
        {
            CreateMap<KerjaKerukLocation, ReportLocationCoordinateDto>();
        }
    }
    public class KerjaKerukAreaReportProfile : Profile
    {
        public KerjaKerukAreaReportProfile()
        {
            CreateMap<KerjaKerukArea, ReportAreaDto>();
        }
    }

    public class KerjaKerukEquipmentReportProfile : Profile
    {
        public KerjaKerukEquipmentReportProfile()
        {
            CreateMap<KerjaKerukEquipment, ReportKerukEquipmentDto>();
        }
    }
}

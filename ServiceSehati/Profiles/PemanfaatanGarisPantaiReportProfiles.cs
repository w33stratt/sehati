using AutoMapper;
using Model;
using Model.Layanan.KerjaKeruk;
using Model.Layanan.KerjaKeruk.Dto;
using Model.Layanan.PemanfaatanGarisPantai;
using Model.Layanan.PemanfaatanGarisPantai.Dto;
using Model.Report;
using System;
using System.Linq;
using System.Runtime.Serialization;

namespace ServiceSehati.Profiles
{
    public class PemanfaatanGarisPantaiReportProfile : Profile
    {
        public PemanfaatanGarisPantaiReportProfile()
        {
            CreateMap<PemanfaatanGarisPantai, PemanfaatanGarisPantaiGeneratePermitRequestDto>()
                .ForMember(dto => dto.Docks, opt => opt.MapFrom(src => src.Docks.Select(x => x.Dock).ToList()));            
        }
    }

    public class PemanfaatanGarisPantaiDocumentReportProfile : Profile
    {
        public PemanfaatanGarisPantaiDocumentReportProfile()
        {
            CreateMap<PemanfaatanGarisPantaiDocument, ReportLayananDocumentDto>();
        }
    }
}

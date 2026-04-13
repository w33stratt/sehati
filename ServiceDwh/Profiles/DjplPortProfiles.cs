using AutoMapper;
using Model;
using Model.Dwh;
using Model.Dwh.Dto;
using Model.Report;

namespace ServiceDwh.Profiles;

public class DjplPortPopupProfile : Profile
{
    public DjplPortPopupProfile()
    {
        CreateMap<DjplPort, DjplPortPopupDto>();
    }
}

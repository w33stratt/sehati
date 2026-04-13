using System.Linq;
using AutoMapper;
using Model;
using Model.Common;
using Model.Report;

// # profiles, # mapping profiles
namespace ServiceSehati.Profiles
{
    public class ReportCompanyProfile : Profile
	{
		public ReportCompanyProfile() 
		{ 
			CreateMap<Company, ReportCompanyDto>();
		}
	}

	public class ReportRegionProfile : Profile
	{
		public ReportRegionProfile()
		{
			CreateMap<Region, ReportRegionDto>();
		}
	}

	public class ReportCoordinateProfile : Profile
	{
		public ReportCoordinateProfile()
		{
			CreateMap<ICoordinate, ReportCoordinateDto>();
		}
	}

	public class ReportDockProfile : Profile
	{
		public ReportDockProfile()
		{
			CreateMap<Dock, ReportDockDto>();
		}
	}

	public class ReportDockInfoProfile : Profile
	{
		public ReportDockInfoProfile()
		{
			CreateMap<DockInfo, ReportDockInfoDto>();
		}
	}

	public class ReportDockTypeProfile : Profile
	{
		public ReportDockTypeProfile()
		{
			CreateMap<DockType, ReportDockTypeDto>();
		}
	}

    public class ReportKbliProfile : Profile
    {
        public ReportKbliProfile()
        {
            CreateMap<Kbli, ReportKbliDto>();
        }
    }

    public class ReportPortDtoProfile : Profile
	{
		public ReportPortDtoProfile()
		{
			CreateMap<Port, ReportPortDto>();
		}
	}

    public class ReportTerminalDtoProfile : Profile
    {
        public ReportTerminalDtoProfile()
        {
            CreateMap<Terminal, ReportTerminalDto>();
        }
    }

    public class ReportSatuanKerjaDtoProfile : Profile
	{
		public ReportSatuanKerjaDtoProfile()
		{
			CreateMap<SatuanKerja, ReportSatuanKerjaDto>();
		}
	}	

	public class ReportEmployeeDtoProfile : Profile
	{
		public ReportEmployeeDtoProfile()
		{
			CreateMap<Employee, ReportEmployeeDto>();
		}
	}
}
